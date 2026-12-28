import React from 'react';
import {Full} from '../../kit/lift';
import {AbsoluteFill, Img, interpolateColors, staticFile, useCurrentFrame} from 'remotion';
import {C, Cursor, card, center, fontFamily, lin, tw} from '../../kit/theme';
import {Connector, DotDraw, GlowEdge, Pill, glide, hop, serif, snap, speedBlur} from '../../kit/motion';
import {CommentBox, Heads, Note, Steps, abs, big, mix, wordTimer} from '../../kit/service';
import {Logo} from '../Branding/Scenes';
import {HUES, World, chipX} from './strands';
import voice from './voice.json';

const at = wordTimer(voice);
const txt = (size: number, weight = 700, color: string = C.navy): React.CSSProperties => ({fontFamily, fontSize: size, fontWeight: weight, color, letterSpacing: '-0.02em', lineHeight: 1.2});
const typed = (t: string, f: number, a: number, speed = 1.5) => t.slice(0, Math.max(0, Math.floor((f - a) * speed)));
const NAMES = ['SEO', 'GEO', 'AEO', 'AIO', 'SXO'];
const ASK = 'Why is my furnace blowing cold air?';
const ANSWER = 'Check the thermostat first, then the air filter. Still cold? Call a technician.';

const Rise: React.FC<{a: number; box: [number, number, number, number]; from?: [number, number]; tilt?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({a, box, from = [0, 220], tilt = 0, children, style}) => {
  const f = useCurrentFrame();
  const p = glide(f, a);
  return <div style={{...card, ...abs(...box), boxSizing: 'border-box', opacity: lin(f, a, a + 7), translate: `${(1 - p) * from[0]}px ${(1 - p) * from[1]}px`, rotate: `${mix(tilt * 3, tilt, p)}deg`, filter: speedBlur((x) => (from[0] + from[1]) * glide(x, a), f, 0.1, 10), ...style}}>{children}</div>;
};
const Tick: React.FC<{size: number; on?: number; bad?: boolean}> = ({size, on = 1, bad}) => <span style={{...center, display: 'inline-flex', width: size, height: size, borderRadius: size, background: bad ? C.red : C.cyan, scale: String(on), flexShrink: 0}}><svg width={size * 0.56} height={size * 0.56} viewBox="0 0 20 20" fill="none" stroke={bad ? '#fff' : C.night} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d={bad ? 'M4 4 L16 16 M16 4 L4 16' : 'M3 11 L8 16 L17 5'} /></svg></span>;
const Line: React.FC<{w: number | string; h?: number; c?: string; o?: number}> = ({w, h = 20, c = C.grey, o = 1}) => <div style={{width: w, height: h, borderRadius: h, background: c, opacity: o}} />;
const Glass: React.FC<{size: number; c?: string}> = ({size, c = C.blue}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" style={{flexShrink: 0}}><path d="M10 3 A7 7 0 1 1 9.9 3 M15 15 L21 21" /></svg>;
const Spark: React.FC<{size: number; c?: string}> = ({size, c = C.cyan}) => <svg width={size} height={size} viewBox="0 0 24 24" fill={c} style={{flexShrink: 0}}><path d="M12 1 C13 8 16 11 23 12 C16 13 13 16 12 23 C11 16 8 13 1 12 C8 11 11 8 12 1 Z" /></svg>;
const Person: React.FC<{size: number; c: string}> = ({size, c}) => <svg width={size} height={size} viewBox="0 0 24 24" fill={c} style={{display: 'block', flexShrink: 0}}><circle cx="12" cy="7" r="5" /><path d="M2 23 C2 16 6 14 12 14 S22 16 22 23 Z" /></svg>;
const Bar: React.FC<{url: string}> = ({url}) => <div style={{height: 64, background: C.grey, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 30}}>{[C.red, '#F4B63F', '#4EB36B'].map((x) => <span key={x} style={{width: 20, height: 20, borderRadius: 20, background: x}} />)}<span style={{marginLeft: 20, padding: '4px 26px', borderRadius: 20, background: '#fff', ...txt(27, 700, C.slate)}}>{url}</span></div>;

/** 1. SCRIPT scene 1: search results and an AI answer get the same question. */
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const [ai, will, dis] = [at(0, 'ask'), at(0, 'will'), at(0, 'discover')];
  const dim = 1 - 0.55 * lin(f, will, will + 10);
  const p = snap(f, dis);
  return (
    <AbsoluteFill>
      <World i={0} />
      <Heads dark out top={118} size={170} mark={1} items={[['your next customer isn’t', 'Just searching', -24, 2], ['they may', 'Ask AI', at(0, 'they') - 2, ai], ['will they', 'Find you?', will, dis]]} />
      <div style={{...card, ...abs(80, 440, 920, 460), boxSizing: 'border-box', padding: '32px 40px', opacity: dim, translate: `0 ${(1 - glide(f, -10)) * 120}px`}}>
        <div style={{height: 96, borderRadius: 60, border: `3px solid ${C.grey}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 30px', ...txt(44, 700)}}><Glass size={46} />{typed('furnace blowing cold air', f, -6, 0.9)}</div>
        {[0, 1, 2].map((i) => <div key={i} style={{marginTop: 26, opacity: lin(f, 24 + i * 6, 32 + i * 6), translate: `0 ${(1 - glide(f, 24 + i * 6)) * 40}px`}}><Line w={[520, 600, 460][i]} h={26} c="#7FC8FF" /><div style={{height: 14}} /><Line w={[760, 700, 740][i]} h={18} /></div>)}
      </div>
      {f >= 0 ? (
        <div style={{position: 'absolute', left: 80, top: 940, width: 920, opacity: mix(0.6, 1, lin(f, ai - 12, ai - 4)) * dim, scale: String(1 + 0.03 * Math.sin(Math.PI * lin(f, ai - 10, ai + 4))), translate: `0 ${(1 - glide(f, -8)) * 160}px`}}>
          <GlowEdge r={40}><div style={{background: '#0B2136', height: 450, boxSizing: 'border-box', padding: '34px 40px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 22, ...txt(44, 700, C.ice)}}><Spark size={50} />{f < ai - 6 ? <span style={{color: '#7E9DB8'}}>Ask anything</span> : typed(ASK, f, ai - 6, 1.6)}</div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 24, marginTop: 44}}>{[780, 820, 700, 420].map((w, i) => <Line key={w} w={w * tw(f, ai + 20 + i * 5, ai + 36 + i * 5)} h={24} c="#2C5D86" />)}</div>
          </div></GlowEdge>
        </div>
      ) : null}
      {f >= dis - 1 ? <div style={{...center, ...abs(220, 838, 640, 170), borderRadius: 100, border: `7px dashed ${C.cyan}`, boxSizing: 'border-box', background: C.night, ...txt(66, 900, C.ice), scale: String(p * (1 + 0.025 * Math.sin(f / 5))), boxShadow: '0 0 120px 30px rgba(6,20,35,.8)', zIndex: 4}}>Your business?</div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 2. A cold house, then two ways to ask for help. */
export const Morning: React.FC = () => {
  const f = useCurrentFrame();
  const [air, one, two, ano, full] = [at(1, 'air'), at(1, 'one'), at(1, 'two'), at(1, 'another'), at(1, 'full')];
  const up = glide(f, one - 4);
  const cool = lin(f, 6, air + 8);
  const k = mix(1, 0.42, up);
  return (
    <AbsoluteFill>
      <World i={1} />
      <Heads dark out top={118} size={170} items={[['a cold morning, and', 'Cold air', 0, at(1, 'cold', 1)], ['one person types', 'Two words', one, two], ['another asks a', 'Full question', ano, full]]} />
      <div style={{position: 'absolute', left: 540, top: mix(890, 590, up), width: 0, height: 0, scale: String(k * (0.8 + 0.2 * glide(f, -4)))}}>
        <div style={{...center, position: 'absolute', left: -330, top: -330, width: 660, height: 660, borderRadius: 660, background: '#0B2136', border: `6px solid #1D3C58`, boxSizing: 'border-box', flexDirection: 'column', boxShadow: '0 40px 100px rgba(0,0,0,.5)'}}>
          <svg width="640" height="640" viewBox="-320 -320 640 640" style={{position: 'absolute'}}>
            {Array.from({length: 49}, (_, n) => { const a = ((-225 + n * 5.6) * Math.PI) / 180; const on = n / 48 < mix(0.75, 0.24, cool); return <path key={n} d={`M${250 * Math.cos(a)} ${250 * Math.sin(a)} L${292 * Math.cos(a)} ${292 * Math.sin(a)}`} stroke={on ? interpolateColors(cool, [0, 1], ['#FFB057', '#59C8FF']) : '#24435F'} strokeWidth="10" strokeLinecap="round" />; })}
          </svg>
          <div style={{...txt(44, 700, '#8FB3D1')}}>Inside</div>
          <div style={{...big, fontSize: 230, color: C.ice}}>{Math.round(mix(21, 13, cool))}°</div>
          <div style={{...txt(44, 700, C.cyan), opacity: lin(f, at(1, 'furnace'), at(1, 'furnace') + 8)}}>Heating on</div>
        </div>
      </div>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, opacity: 1 - up}} fill="none" stroke="#8ED8FF" strokeWidth="12" strokeLinecap="round">
        {[0, 1, 2, 3].map((n) => { const p = lin(f, at(1, 'blowing') + n * 4, at(1, 'blowing') + 26 + n * 4); return <path key={n} d={`M${150 + n * 34} ${1270 + n * 48} q130 -46 260 0 t260 0 t260 0`} pathLength={1} strokeDasharray="0.6 1" strokeDashoffset={0.6 - 1.6 * p} opacity={p > 0 && p < 1 ? 0.85 : 0} />; })}
      </svg>
      {f > two - 12 ? <Rise a={two - 10} box={[90, 790, 560, 150]} from={[-300, 0]} style={{borderRadius: 80, display: 'flex', alignItems: 'center', gap: 24, padding: '0 44px', ...txt(52, 800)}}><Glass size={54} />{typed('furnace repair', f, two - 6, 1)}</Rise> : null}
      {f > full - 14 ? <Rise a={full - 12} box={[190, 990, 800, 380]} from={[300, 0]} style={{background: C.blue, border: 0, padding: '40px 50px', ...txt(62, 800, C.night)}}><Spark size={60} c={C.night} /><div style={{marginTop: 14}}>{typed('Why is my furnace blowing cold air, and what can I check first?', f, full - 8, 2.2)}</div></Rise> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 3. ADDED trend: 42 of 100 people light up. */
export const Trend: React.FC = () => {
  const f = useCurrentFrame();
  const [s, n] = [at(2, 'in'), at(2, '42%')];
  const lit = 42 * tw(f, n - 4, n + 30);
  return (
    <AbsoluteFill>
      <World i={2} />
      <Heads dark out top={118} size={180} items={[['and it’s', 'Not rare', 0, at(2, 'rare')], ['in a US survey', '42%', s, n]]} />
      <div style={{...abs(110, 455, 860, 730), display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 0, background: 'rgba(8,28,48,.92)', borderRadius: 48, padding: 26, boxSizing: 'border-box', border: '3px solid #1D3C58'}}>
        {Array.from({length: 100}, (_, i) => { const on = lit > i; const p = lin(f, 2 + (i % 10) + Math.floor(i / 10), 10 + (i % 10) + Math.floor(i / 10)); return <div key={i} style={{...center, opacity: p, scale: String(p * (on ? 1.08 : 0.94))}}><Person size={50} c={on ? C.cyan : '#2B4C6B'} /></div>; })}
      </div>
      <div style={{position: 'absolute', top: 1206, left: 90, right: 90, textAlign: 'center', ...txt(46, 800, C.ice), opacity: lin(f, at(2, 'adults'), at(2, 'adults') + 8)}}>of US adults use AI chatbots<br />to search for information</div>
      <div style={{...abs(110, 1352, 420, 78), borderRadius: 16, overflow: 'hidden', border: '2px solid #2B4C6B', opacity: lin(f, s + 8, s + 16)}}><Img src={staticFile('SearchAnswers/source.jpg')} style={{width: '100%'}} /></div>
      <div style={{position: 'absolute', left: 560, top: 1354, ...txt(30, 700, '#A9C3D9'), opacity: lin(f, s + 8, s + 16)}}>Source: Pew Research Center,<br />US adults</div>
    </AbsoluteFill>
  );
};

/** 4. SCRIPT scene 2: a website falls apart, one problem at a time. */
export const Broken: React.FC = () => {
  const f = useCurrentFrame();
  const [w, o, s, pe, sy, un] = [at(3, 'weak'), at(3, 'outdated'), at(3, 'structure'), at(3, 'people'), at(3, 'search'), at(3, 'understand')];
  const weak = lin(f, w + 4, w + 18), old = lin(f, o, o + 12), fall = glide(f, s);
  const page = (x: number, y: number, name: string, i: number) => {
    const drop = i ? fall : 0;
    return (
      <div key={name} style={{...card, ...abs(x - 135, y, 270, 300), boxSizing: 'border-box', borderRadius: 28, padding: 26, display: 'flex', flexDirection: 'column', gap: 18, background: interpolateColors(old, [0, 1], ['#FFFFFF', '#E9DFC6']), translate: `${drop * [0, -26, 10, 34][i]}px ${drop * [0, 60, 96, 34][i] - (1 - glide(f, i * 3 - 4)) * 200}px`, rotate: `${drop * [0, -11, 7, 15][i]}deg`}}>
        <div style={txt(36, 900)}>{name}</div>
        {[1, 0.85, 0.95, 0.6].map((q, k) => <Line key={k} w={`${q * 100 * (k > 1 ? 1 - weak : 1)}%`} c={interpolateColors(weak, [0, 1], ['#7FA3C2', '#CBBE9C'])} />)}
        {i === 0 ? <div style={{...center, position: 'absolute', right: -116, top: 150, padding: '10px 24px', borderRadius: 14, background: C.red, ...txt(36, 900, '#fff'), rotate: '9deg', opacity: lin(f, o, o + 3), scale: String(1.6 - 0.6 * snap(f, o))}}>Last updated 2017</div> : null}
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <World i={3} />
      <Heads dark out top={118} size={165} items={[['the problem:', 'Weak content', -6, at(3, 'content')], ['or work that is', 'Outdated', o - 3, o], ['and poor', 'Structure', at(3, 'poor'), s], ['which is hard to', 'Understand', at(3, 'difficult'), un]]} />
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}} fill="none" stroke={interpolateColors(fall, [0, 1], ['#59C8FF', '#D92D20'])} strokeWidth="9" strokeLinecap="round">
        {[210, 540, 870].map((x) => <path key={x} d={`M540 770 V830 H${x} V890`} strokeDasharray={`${mix(400, 26, Math.min(1, fall))} ${34 * Math.min(1, fall)}`} opacity={1 - 0.4 * fall} />)}
      </svg>
      {page(540, 470, 'Home', 0)}{page(210, 880, 'Services', 1)}{page(540, 880, 'About', 2)}{page(870, 880, 'Contact', 3)}
      {([[pe, 'People', 250], [sy, 'Search', 600]] as const).map(([a, l, x], i) => f >= a - 2 ? <div key={l} style={{...center, gap: 18, ...abs(x - 60, 1330, 340, 116), borderRadius: 70, background: C.night, border: `5px solid ${C.red}`, boxSizing: 'border-box', ...txt(48, 900, C.ice), scale: String(snap(f, a - 2)), rotate: `${Math.sin(f / 6 + i) * 2}deg`}}>{i ? <Glass size={46} c={C.ice} /> : <Person size={44} c={C.ice} />}{l}?</div> : null)}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 5. Real questions bounce off a vague page. */
export const Vague: React.FC = () => {
  const f = useCurrentFrame();
  const [q, ans, no] = [at(4, 'quality'), at(4, 'answer'), at(4, 'question')];
  const does = at(4, 'does');
  const hits = [does - 4, does + 6, does + 16];
  const jolt = hits.reduce((a, h) => a + (f >= h ? Math.exp(-(f - h) / 5) * Math.sin((f - h) * 1.5) * 16 : 0), 0);
  return (
    <AbsoluteFill>
      <World i={4} />
      <Heads dark out top={118} size={160} items={[['a page that only says', 'Quality service', 0, q], ['does not answer', 'Real questions', does, ans]]} />
      <Rise a={-4} box={[130, 450, 820, 560]} style={{overflow: 'hidden', marginLeft: jolt}}>
        <Bar url="your-business / services" />
        <div style={{...center, flexDirection: 'column', gap: 34, height: 490}}>
          <div style={{fontFamily: serif, fontStyle: 'italic', fontWeight: 600, fontSize: 86, lineHeight: 1.1, textAlign: 'center', color: C.navy, opacity: lin(f, q - 3, q + 6), translate: `0 ${(1 - glide(f, q - 3)) * 40}px`}}>Quality service<br />you can trust</div>
          <Line w={520} /><Line w={400} />
        </div>
      </Rise>
      {['Why is the air cold?', 'What does a repair cost?', 'Do you cover my area?'].map((t, i) => {
        const h = hits[i];
        const rise = lin(f, h - 12, h);
        const back = glide(f, h);
        const y = f < h ? mix(1500, 960, rise * rise) : mix(960, 1080 + i * 122, back);
        return f >= h - 12 ? <div key={t} style={{...center, position: 'absolute', left: [100, 250, 130][i], top: y, height: 104, padding: '0 40px', borderRadius: 70, gap: 22, background: C.blue, ...txt(48, 800, C.night), rotate: `${(1 - back) * (i % 2 ? 6 : -6)}deg`, whiteSpace: 'nowrap', zIndex: 3}}>{t}{f >= no - 4 + i * 3 ? <Tick bad size={58} on={snap(f, no - 4 + i * 3)} /> : null}</div> : null;
      })}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 6. Fifteen loose letters fall into five names. */
export const Letters: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World i={5} />
      <Heads out top={118} size={150} items={[['so what do all those', 'Letters mean?', 0, at(5, 'letters')]]} />
      {NAMES.map((n, r) => [...n].map((ch, c) => {
        const k = r * 3 + c;
        const p = glide(f, 8 + ((k * 7) % 15) * 1.6);
        const sx = 60 + ((k * 337) % 860), sy = 480 + ((k * 223) % 860);
        return <div key={k} style={{...center, position: 'absolute', left: mix(sx, 300 + c * 166, p), top: mix(sy, 450 + r * 192, p), width: 154, height: 172, borderRadius: 34, background: HUES[r], ...big, fontSize: 118, color: C.night, rotate: `${(1 - p) * (((k * 53) % 90) - 45)}deg`, opacity: lin(f, -4 + (k % 5), 4 + (k % 5)), boxShadow: '0 20px 44px rgba(10,26,44,.2)'}}>{ch}</div>;
      }))}
    </AbsoluteFill>
  );
};

/** Row of the five names; the one being explained is lit. */
const Chips: React.FC<{on: (i: number) => number; y?: number}> = ({on, y = 432}) => (
  <>{NAMES.map((n, i) => <div key={n} style={{...center, position: 'absolute', left: chipX(i) - 88, top: y, width: 176, height: 100, borderRadius: 34, background: interpolateColors(on(i), [0, 1], ['#FFFFFF', HUES[i]]), border: `5px solid ${HUES[i]}`, boxSizing: 'border-box', ...txt(54, 900, C.night), scale: String(1 + 0.12 * on(i)), zIndex: 4}}>{n}</div>)}</>
);

/** 7. SCRIPT scene 3, first half. */
export const Found: React.FC = () => {
  const f = useCurrentFrame();
  const [im, dis, geo, aeo, ai, dir] = [at(6, 'improves'), at(6, 'discoverability'), at(6, 'geo'), at(6, 'aeo'), at(6, 'ai-generated'), at(6, 'direct')];
  const gone = glide(f, geo - 6);
  const w = lin(f, geo - 6, geo + 2);
  return (
    <AbsoluteFill>
      <World i={6} />
      <Heads out top={118} size={150} items={[['SEO improves search', 'Discoverability', 0, dis], ['GEO and AEO prepare', 'AI answers', geo - 2, ai], ['and', 'Direct answers', at(6, 'and', 1), dir]]} />
      <Chips on={(i) => (i === 0 ? snap(f, 2) * (1 - w) : i === 1 ? snap(f, geo) : i === 2 ? snap(f, aeo) : 0)} />
      {gone < 0.98 ? <div style={{...card, ...abs(110, 620, 860, 790), boxSizing: 'border-box', padding: 44, opacity: lin(f, 0, 8) * (1 - w), translate: `${-gone * 700}px ${(1 - glide(f, 0)) * 200}px`}}>
        <div style={{height: 100, borderRadius: 60, border: `3px solid ${C.grey}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 34px', ...txt(44, 700)}}><Glass size={48} />furnace blowing cold air</div>
        {[0, 1, 2].map((i) => {
          const you = i === 1, a = dis - 6;
          return <div key={i} style={{marginTop: 26, height: 168, borderRadius: 30, boxSizing: 'border-box', padding: '26px 32px', border: you && f >= a ? `6px solid ${C.blue}` : '6px solid transparent', background: you && f >= a ? '#E6F5FF' : '#F5F8FA', scale: String(you ? 1 + 0.05 * snap(f, a) : 1), opacity: lin(f, im + i * 4 - 8, im + i * 4)}}>
            {you ? <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', ...txt(50, 900)}}>Your page<Tick size={70} on={snap(f, a + 4)} /></div> : <><Line w={[440, 0, 500][i]} h={28} c="#A9D9FF" /><div style={{height: 18}} /><Line w={680} h={20} /><div style={{height: 14}} /><Line w={560} h={20} /></>}
          </div>;
        })}
      </div> : null}
      {f >= geo - 4 ? <Rise a={geo - 4} box={[110, 600, 860, 130]} from={[400, 0]} style={{background: C.blue, border: 0, borderRadius: 60, ...center, ...txt(46, 800, C.night)}}>{ASK}</Rise> : null}
      {f >= ai - 8 ? <div style={{position: 'absolute', left: 110, top: 764, width: 860, opacity: lin(f, ai - 6, ai + 2), translate: `0 ${(1 - glide(f, ai - 6)) * 160}px`}}><GlowEdge r={40}><div style={{background: C.night, padding: '32px 44px', height: 330, boxSizing: 'border-box'}}><div style={{display: 'flex', alignItems: 'center', gap: 16, ...txt(36, 800, C.cyan)}}><Spark size={42} />AI-generated answer</div><div style={{marginTop: 18, ...txt(48, 700, C.ice)}}>{typed(ANSWER, f, ai - 2, 2.6)}</div></div></GlowEdge></div> : null}
      {f >= dir - 8 ? <Rise a={dir - 6} box={[110, 1140, 860, 280]} style={{padding: '34px 44px', borderColor: C.blue, borderWidth: 6}}><div style={txt(36, 800, C.slate)}>Direct answer</div><div style={{marginTop: 12, ...txt(66, 900)}}>Check the thermostat and the filter.</div></Rise> : null}
      <Note />
    </AbsoluteFill>
  );
};

/** 8. SCRIPT scene 3, second half: AI reads the page, then a person uses it. */
export const Read: React.FC = () => {
  const f = useCurrentFrame();
  const [foc, ori, sxo, im, web, ex] = [at(7, 'focuses'), at(7, 'ai-oriented'), at(7, 'sxo'), at(7, 'improves'), at(7, 'search-to-website'), at(7, 'experience')];
  const out = lin(f, sxo - 10, sxo - 2);
  const scan = lin(f, foc, sxo - 10);
  const s2 = glide(f, web);
  const press = lin(f, ex + 8, ex + 20);
  return (
    <AbsoluteFill>
      <World i={7} />
      <Heads out top={118} size={150} items={[['AIO is optimisation that is', 'AI-oriented', 0, ori], ['SXO improves the', 'Experience', sxo - 2, im], ['from search', 'To website', web - 2, at(7, 'search-to-website') + 6]]} />
      <Chips on={(i) => (i === 3 ? snap(f, 2) * (1 - out) : i === 4 ? snap(f, sxo) : 0)} />
      {out < 1 ? <Rise a={-2} box={[150, 610, 780, 800]} style={{overflow: 'hidden', opacity: lin(f, -2, 6) * (1 - out)}}>
        <Bar url="your-business / furnace-help" />
        <div style={{padding: '34px 44px', display: 'flex', flexDirection: 'column', gap: 30}}>
          {[['Topic', 'Cold air from a furnace'], ['Answer', 'Thermostat, then filter'], ['Service', 'Furnace repair'], ['Next step', 'Request a visit']].map(([l, t], i) => { const a = foc + ((sxo - 10 - foc) * (i + 0.6)) / 4.2; const on = f >= a; return <div key={l} style={{height: 126, borderRadius: 28, boxSizing: 'border-box', padding: '0 30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: on ? '#E3FBF7' : '#F1F5F8', border: `5px solid ${on ? HUES[3] : 'transparent'}`, ...txt(40, 800)}}>{t}<span style={{padding: '8px 22px', borderRadius: 40, background: HUES[3], ...txt(32, 900, C.night), scale: String(snap(f, a))}}>{l}</span></div>; })}
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: mix(70, 760, scan), height: 12, background: HUES[3], boxShadow: `0 0 50px 22px rgba(0,185,165,.35)`}} />
      </Rise> : null}
      {f >= sxo - 6 ? <div style={{...abs(270, 590, 540, 850), borderRadius: 76, background: C.night, padding: 18, boxSizing: 'border-box', opacity: lin(f, sxo - 6, sxo + 2), translate: `0 ${(1 - glide(f, sxo - 6)) * 300}px`, boxShadow: '0 40px 90px rgba(6,20,35,.35)'}}>
        <div style={{position: 'relative', height: '100%', borderRadius: 60, overflow: 'hidden', background: '#fff'}}>
          <div style={{position: 'absolute', inset: 0, translate: `${-s2 * 504}px 0`, padding: '56px 34px', display: 'flex', flexDirection: 'column', gap: 28}}>
            <div style={{height: 82, borderRadius: 50, border: `3px solid ${C.grey}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 24px', ...txt(32, 700)}}><Glass size={36} />furnace help</div>
            {[0, 1, 2].map((i) => <div key={i} style={{borderRadius: 26, padding: '20px 26px', boxSizing: 'border-box', height: 138, background: i ? '#F1F5F8' : '#E6F5FF', border: i ? undefined : `5px solid ${C.blue}`}}>{i ? <><Line w={280} h={24} c="#A9D9FF" /><div style={{height: 18}} /><Line w={380} /></> : <div style={txt(42, 900)}>Your page<div style={txt(30, 700, C.slate)}>Clear furnace help</div></div>}</div>)}
          </div>
          <div style={{position: 'absolute', inset: 0, translate: `${(1 - s2) * 504}px 0`, padding: '56px 38px', display: 'flex', flexDirection: 'column', gap: 26}}>
            <div style={{fontFamily: serif, fontStyle: 'italic', fontWeight: 600, fontSize: 54, lineHeight: 1.12, color: C.navy}}>Furnace blowing cold air?</div>
            {['Check the thermostat', 'Check the filter', 'Still cold? Call us'].map((t, i) => <div key={t} style={{display: 'flex', alignItems: 'center', gap: 18, ...txt(35, 700), opacity: lin(f, web + 8 + i * 4, web + 14 + i * 4)}}><Tick size={44} />{t}</div>)}
            <div style={{...center, height: 116, borderRadius: 60, marginTop: 40, background: press >= 0.5 ? C.cyan : C.blue, ...txt(42, 900, C.night), scale: String(1 - 0.06 * Math.sin(Math.PI * press))}}>{press >= 0.5 ? 'Visit requested' : 'Request a visit'}</div>
          </div>
        </div>
      </div> : null}
      {f > sxo + 4 ? <Cursor x={hop(f, [[0, 960], [sxo + 8, 640], [ex - 4, 620]], glide)} y={hop(f, [[0, 1600], [sxo + 8, 840], [ex - 4, 1250]], glide)} press={f < ex ? lin(f, web - 8, web + 4) : press} /> : null}
      <Note />
    </AbsoluteFill>
  );
};

/** 9. The five strands become one. */
export const OneGoal: React.FC = () => {
  const f = useCurrentFrame();
  const o = at(8, 'one');
  const m = glide(f, o - 4);
  const words: [string, number][] = [['Clear', at(8, 'clear')], ['Helpful', at(8, 'helpful')], ['Easy to use', at(8, 'easy')]];
  return (
    <AbsoluteFill>
      <World i={8} />
      <Heads out top={118} size={180} mark={1} items={[['five', 'Names', 0, at(8, 'names')], ['one', 'Goal', o - 1, at(8, 'goal')]]} />
      {NAMES.map((n, i) => { const x = mix(chipX(i), 540, m); return <div key={n} style={{...center, position: 'absolute', left: x - 88, top: mix(470, 640, m), width: 176, height: 110, borderRadius: 34, background: HUES[i], ...txt(56, 900, C.night), opacity: 1 - lin(f, o + 6, o + 13), scale: String(1 + 0.14 * Math.sin(Math.PI * lin(f, i * 2, i * 2 + 10)))}}>{n}</div>; })}
      {f >= o + 5 ? <div style={{position: 'absolute', left: 540 - 60, top: 640, width: 120, height: 120, borderRadius: 120, background: C.cyan, scale: String(snap(f, o + 5)), boxShadow: `0 0 ${80 + 30 * Math.sin(f / 7)}px 24px rgba(0,200,255,.55)`}} /> : null}
      {words.map(([w, a], i) => f >= a - 3 ? <div key={w} style={{...center, position: 'absolute', left: 180, top: 830 + i * 196, width: 720, height: 168, borderRadius: 100, background: '#fff', border: `7px solid ${C.blue}`, boxSizing: 'border-box', ...big, fontSize: 100, color: C.navy, scale: String(0.6 + 0.4 * snap(f, a - 3)), opacity: lin(f, a - 3, a + 1), boxShadow: '0 24px 60px rgba(10,26,44,.18)'}}>{w}</div> : null)}
    </AbsoluteFill>
  );
};

/** 10. SCRIPT scene 4: everything we combine. */
const SIX: [string, string, string[]][] = [
  ['Technical SEO', 'technical', ['M20 24 H80 V76 H20 Z', 'M34 44 L46 52 L34 60', 'M54 62 H68']],
  ['Keyword research', 'keyword', ['M44 18 A26 26 0 1 1 43.9 18', 'M63 63 L84 84']],
  ['Useful content', 'useful', ['M26 14 H74 V86 H26 Z', 'M38 34 H62', 'M38 50 H62', 'M38 66 H52']],
  ['Structured data', 'structured', ['M36 18 C20 18 34 46 18 50 C34 54 20 82 36 82', 'M64 18 C80 18 66 46 82 50 C66 54 80 82 64 82']],
  ['Entity clarity', 'entity', ['M50 38 A12 12 0 1 1 49.9 38', 'M41 42 L24 24', 'M59 42 L76 24', 'M50 62 V84']],
  ['User experience', 'user', ['M32 10 H68 V90 H32 Z', 'M42 66 H58', 'M45 80 H55']],
];
export const Combine: React.FC = () => {
  const f = useCurrentFrame();
  const c = at(9, 'combine');
  const s = glide(f, c - 4);
  return (
    <AbsoluteFill>
      <World i={9} />
      <Heads out top={118} size={165} items={[['at AI Growth Pilot', 'We combine', at(9, 'at'), c]]} />
      <div style={{...center, position: 'absolute', left: 540 - mix(840, 430, s) / 2, top: mix(560, 420, s), width: mix(840, 430, s), height: mix(660, 320, s), borderRadius: mix(70, 44, s), background: C.night, overflow: 'hidden', boxShadow: '0 40px 90px rgba(6,20,35,.35)', opacity: lin(f, 0, 7)}}><Logo w={mix(700, 340, s)} /></div>
      {SIX.map(([l, w, d], i) => { const a = at(9, w) - 3; return f >= a ? (
        <div key={l} style={{...card, ...abs(i % 2 ? 555 : 85, 778 + Math.floor(i / 2) * 222, 440, 204), boxSizing: 'border-box', borderWidth: 5, borderColor: C.blue, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, opacity: lin(f, a, a + 5), translate: `${(1 - glide(f, a)) * (i % 2 ? 160 : -160)}px 0`}}>
          <DotDraw paths={d} at={a} size={92} /><div style={txt(44, 900)}>{l}</div>
        </div>) : null; })}
    </AbsoluteFill>
  );
};

/** 11. Technical SEO and keyword research, in plain words. */
export const Audit: React.FC = () => {
  const f = useCurrentFrame();
  const [ch, fo, rd, then, real, cu] = [at(10, 'check'), at(10, 'found'), at(10, 'read'), at(10, 'then'), at(10, 'real'), at(10, 'customers')];
  const out = lin(f, then - 8, then);
  const qs: [string, number, number][] = [['Why is the air cold?', 110, 560], ['What does it cost?', 510, 720], ['Can you come today?', 100, 1090], ['Do you cover my area?', 430, 1250]];
  return (
    <AbsoluteFill>
      <World i={10} />
      <Steps n={1} of={3} />
      <Heads out top={150} size={150} items={[['first, can your pages be', 'Found and read', 0, fo], ['then we learn the', 'Real questions', then - 2, real]]} />
      {out < 1 ? ['Home', 'Services', 'Service areas', 'Contact'].map((n, i) => { const a = ch + 8 + i * ((rd - ch - 8) / 3); const on = f >= a; return (
        <Rise key={n} a={4 + i * 4} box={[160, 520 + i * 218, 760, 188]} from={[i % 2 ? 260 : -260, 0]} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 44px', borderWidth: 6, borderColor: on ? C.cyan : C.grey, opacity: lin(f, 4 + i * 4, 11 + i * 4) * (1 - out)}}>
          <div><div style={txt(52, 900)}>{n}</div><div style={txt(34, 700, C.slate)}>{on ? 'Can be read' : 'Checking'}</div></div>{on ? <Tick size={78} on={snap(f, a)} /> : <Glass size={66} c={C.slate} />}
        </Rise>); }) : null}
      {f >= then - 2 ? <>
        {[[330, 670], [720, 830], [320, 1090], [660, 1250]].map(([x, y], i) => <Connector key={i} d={`M540 960 L${x} ${y}`} at={real - 6 + i * 6} dot={false} />)}
        <div style={{...center, ...abs(290, 880, 500, 160), borderRadius: 90, background: C.night, ...txt(56, 900, C.ice), scale: String(snap(f, then))}}>Furnace repair</div>
        {qs.map(([t, x, y], i) => { const a = real - 2 + i * 6; return f >= a ? <div key={t} style={{...center, position: 'absolute', left: x, top: y, height: 118, padding: '0 40px', borderRadius: 70, background: f >= cu ? C.cyan : C.blue, ...txt(46, 800, C.night), whiteSpace: 'nowrap', scale: String(snap(f, a) * (1 + 0.06 * Math.sin(Math.PI * lin(f, cu + i * 3, cu + 10 + i * 3))))}}>{t}</div> : null; })}
      </> : null}
      <Note />
    </AbsoluteFill>
  );
};

/** 12. Useful content and structured data, in plain words. */
export const Label: React.FC = () => {
  const f = useCurrentFrame();
  const [pl, la, fa, se, co] = [at(11, 'plain'), at(11, 'label'), at(11, 'facts'), at(11, 'search'), at(11, 'correctly')];
  const rows: [string, string][] = [['Service', 'Furnace repair'], ['Area', 'Maple District'], ['Hours', 'Open until 6 PM']];
  return (
    <AbsoluteFill>
      <World i={11} />
      <Steps n={2} of={3} />
      <Heads out top={150} size={155} items={[['we answer in', 'Plain words', 0, pl], ['and label the', 'Facts', la - 2, fa], ['so systems read them', 'Correctly', at(11, 'so'), co]]} />
      <Rise a={-2} box={[90, 490, 900, 480]} style={{padding: '40px 50px'}}>
        <div style={{fontFamily: serif, fontStyle: 'italic', fontWeight: 600, fontSize: 66, lineHeight: 1.12, color: C.navy}}>{ASK}</div>
        <div style={{marginTop: 28, ...txt(48, 700), lineHeight: 1.32}}>{typed(ANSWER, f, pl - 12, 2.4)}</div>
      </Rise>
      {rows.map(([l, t], i) => { const a = la + 2 + i * 6; const ok = se + i * 7; return f >= a ? (
        <div key={l} style={{...card, ...abs(90, 1000 + i * 142, 900, 124), borderRadius: 34, boxSizing: 'border-box', borderWidth: 5, borderColor: f >= ok ? C.cyan : C.grey, display: 'flex', alignItems: 'center', padding: '0 34px', gap: 34, opacity: lin(f, a, a + 6), translate: `${(1 - glide(f, a)) * 300}px 0`}}>
          <span style={{...center, width: 200, height: 76, borderRadius: 24, background: C.blue, ...txt(40, 900, C.night)}}>{l}</span><span style={{flex: 1, ...txt(48, 800)}}>{t}</span>{f >= ok ? <Tick size={64} on={snap(f, ok)} /> : null}
        </div>) : null; })}
      <Note />
    </AbsoluteFill>
  );
};

/** 13. Entity clarity and user experience, in plain words. */
export const Entity: React.FC = () => {
  const f = useCurrentFrame();
  const [who, what, where, nx, easy] = [at(12, 'who'), at(12, 'what'), at(12, 'where'), at(12, 'next'), at(12, 'easy')];
  const press = lin(f, easy, easy + 12);
  const nodes: [string, string, number, number, number][] = [['Who', 'Heating experts', 285, 580, who], ['What', 'Furnace repair', 795, 580, what], ['Where', 'Maple District', 540, 1160, where]];
  return (
    <AbsoluteFill>
      <World i={12} />
      <Steps n={3} of={3} />
      <Heads out top={150} size={150} items={[['we make it clear', 'Who you are', 0, who], ['and', 'What you do', what - 2, what + 1], ['and', 'Where you work', at(12, 'and'), where], ['and the next step is', 'Easy', at(12, 'and', 1), easy]]} />
      {nodes.map(([l, , x, y, a]) => <Connector key={l} d={`M540 890 L${x} ${y + 90}`} at={a - 4} />)}
      <div style={{...center, ...abs(370, 780, 340, 220), borderRadius: 120, background: C.night, textAlign: 'center', ...txt(52, 900, C.ice), scale: String(0.7 + 0.3 * snap(f, 2)), opacity: lin(f, 0, 6), boxShadow: `0 0 70px 14px rgba(0,180,255,${0.3 + 0.12 * Math.sin(f / 8)})`}}>Your<br />business</div>
      {nodes.map(([l, t, x, y, a]) => f >= a - 2 ? <div key={l} style={{...card, ...center, flexDirection: 'column', ...abs(x - 215, y - 10, 430, 176), boxSizing: 'border-box', borderWidth: 5, borderColor: C.blue, scale: String(snap(f, a - 2))}}><span style={txt(36, 800, C.slate)}>{l}</span><span style={txt(50, 900)}>{t}</span></div> : null)}
      {f >= nx - 6 ? <div style={{...center, ...abs(190, 1348, 700, 124), borderRadius: 80, background: press >= 0.5 ? C.cyan : C.blue, ...txt(54, 900, C.night), scale: String(snap(f, nx - 6) * (1 - 0.07 * Math.sin(Math.PI * press))), boxShadow: '0 24px 50px rgba(10,26,44,.25)'}}>{press >= 0.5 ? 'Visit requested' : 'Request a visit'}</div> : null}
      {f >= nx - 4 ? <Cursor x={hop(f, [[0, 1000], [nx, 760]], glide)} y={hop(f, [[0, 1650], [nx, 1410]], glide)} press={press} /> : null}
      <Note />
    </AbsoluteFill>
  );
};

/** Northline's page. Each value 0..1 completes one part. */
const Page: React.FC<{ans?: number; head?: number; data?: number; enq?: number; drop?: number; style?: React.CSSProperties}> = ({ans = 0, head = 0, data = 0, enq = 0, drop = 1, style}) => {
  const all = Math.min(ans, head, data, enq);
  const swap = (p: number, h: number, bad: React.ReactNode, good: React.ReactNode) => (
    <div style={{position: 'relative', height: h}}>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p, translate: `0 ${-p * 30}px`}}>{bad}</div>
      <div style={{position: 'absolute', inset: 0, opacity: p, translate: `0 ${(1 - p) * 40}px`}}>{good}</div>
    </div>
  );
  const qa = (q: string, a: string) => <div style={{borderRadius: 26, background: '#E6F5FF', padding: '18px 28px', height: 146, boxSizing: 'border-box', marginBottom: 18}}><div style={txt(40, 900)}>{q}</div><div style={{marginTop: 6, ...txt(34, 700, '#41566A')}}>{a}</div></div>;
  return (
    <div style={{...card, ...abs(110, 460, 860, 980), boxSizing: 'border-box', overflow: 'hidden', borderWidth: 6, borderColor: all > 0.9 ? C.cyan : C.grey, boxShadow: all > 0.9 ? '0 0 90px rgba(0,200,255,.45)' : card.boxShadow, opacity: Math.min(1, drop * 2), translate: `0 ${(1 - drop) * 300}px`, ...style}}>
      <Bar url="northline-home / heating" />
      <div style={{padding: '26px 40px', display: 'flex', flexDirection: 'column', gap: 18}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}><svg width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill={C.navy} /><path d="M14 34 L32 16 L50 34 M22 30 V48 H42 V30" fill="none" stroke={C.cyan} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" /></svg><span style={txt(42, 900)}>Northline Home Services</span></div>
        {swap(head, 130, <div style={{...txt(58, 800, '#8FA3B5'), paddingTop: 26}}>Welcome to our website</div>, <div style={{fontFamily: serif, fontStyle: 'italic', fontWeight: 600, fontSize: 58, lineHeight: 1.1, color: C.navy}}>Furnace repair, explained in plain words</div>)}
        {swap(ans, 310, <div style={{display: 'flex', flexDirection: 'column', gap: 26, paddingTop: 16}}><div style={txt(40, 700, '#8FA3B5')}>Quality service you can trust.</div>{[94, 86, 90, 60].map((w) => <Line key={w} w={`${w}%`} h={24} />)}</div>, <>{qa('Why is the air cold?', 'Often the thermostat or the filter.')}{qa('What happens on a visit?', 'We check, explain, then you decide.')}</>)}
        {swap(data, 96, <div style={{display: 'flex', gap: 16}}>{[0, 1, 2].map((i) => <div key={i} style={{flex: 1, height: 84, borderRadius: 24, border: '4px dashed #C3CED8', boxSizing: 'border-box'}} />)}</div>, <div style={{display: 'flex', gap: 16}}>{['Repair', 'Maple District', 'Until 6 PM'].map((t) => <div key={t} style={{...center, flex: t.length > 10 ? 1.35 : 1, height: 84, borderRadius: 24, background: '#D9FFFF', border: `4px solid ${HUES[1]}`, boxSizing: 'border-box', ...txt(33, 800), whiteSpace: 'nowrap'}}>{t}</div>)}</div>)}
        {swap(enq, 124, <div style={{...txt(36, 700, '#8FA3B5'), paddingTop: 30, textAlign: 'center'}}>Contact details are on another page</div>, <div style={{...center, height: 118, borderRadius: 60, background: C.blue, ...txt(50, 900, C.night)}}>Request a visit</div>)}
      </div>
    </div>
  );
};
/** 14 and 15. SCRIPT scene 5: the same page, before and after. */
export const Before: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World i={13} />
      <Heads out top={118} size={165} items={[['imagine', 'Northline', 0, at(13, 'northline')], ['with', 'Vague pages', at(13, 'with'), at(13, 'vague')]]} />
      <Page drop={glide(f, 2)} />
      <div style={{position: 'absolute', right: 66, top: 420, rotate: '6deg', zIndex: 3}}><Pill at={at(13, 'pages')} tone="bad" size={52}>Before</Pill></div>
      <Note />
    </AbsoluteFill>
  );
};
export const After: React.FC = () => {
  const f = useCurrentFrame();
  const [an, he, da, en] = [at(14, 'helpful'), at(14, 'clear'), at(14, 'accurate'), at(14, 'easier')];
  const s = (a: number) => tw(f, a, a + 16);
  return (
    <AbsoluteFill>
      <World i={14} />
      <Heads out top={118} size={155} mark={3} items={[['now picture', 'Helpful answers', 0, an], ['with', 'Clear headings', he - 2, he], ['accurate', 'Structured data', da - 1, at(14, 'structured')], ['and an easier', 'Enquiry journey', at(14, 'and'), at(14, 'enquiry')]]} />
      <Page ans={s(an)} head={s(he)} data={s(da)} enq={s(en)} />
      <div style={{position: 'absolute', right: 66, top: 420, rotate: '6deg', zIndex: 3}}><Pill at={at(14, 'journey')} tone="good" size={52}>After</Pill></div>
      <Note />
    </AbsoluteFill>
  );
};

/** 16. SCRIPT scene 5: clear to people and to search systems. No placement is promised. */
export const Clearer: React.FC = () => {
  const f = useCurrentFrame();
  const [cl, cu, di] = [at(15, 'clearer'), at(15, 'customers'), at(15, 'discovery')];
  const s = mix(1, 0.62, glide(f, 4));
  const side = (a: number, top: number, icon: React.ReactNode, title: string, sub: string, dark?: boolean) => f >= a - 4 ? <Rise a={a - 4} box={[90, top, 900, 190]} from={[dark ? 300 : -300, 0]} style={{display: 'flex', alignItems: 'center', gap: 34, padding: '0 44px', background: dark ? C.night : '#fff', borderColor: C.cyan, borderWidth: 5}}>{icon}<div style={{flex: 1}}><div style={txt(50, 900, dark ? C.ice : C.navy)}>{title}</div><div style={txt(37, 700, dark ? '#A9C3D9' : C.slate)}>{sub}</div></div><Tick size={76} on={snap(f, a + 4)} /></Rise> : null;
  return (
    <AbsoluteFill>
      <World i={15} />
      <Heads out top={118} size={165} mark={0} items={[['its expertise becomes', 'Clearer', 0, cl]]} />
      <Page ans={1} head={1} data={1} enq={1} style={{scale: String(s), transformOrigin: '50% 0', top: mix(460, 420, glide(f, 4))}} />
      {side(cu, 1046, <Person size={90} c={C.blue} />, 'Customers', '“Now I know what to do.”')}
      {side(di, 1260, <Spark size={90} />, 'Discovery systems', 'Topic, service and area are clear', true)}
      <Note />
    </AbsoluteFill>
  );
};

/** 17. SCRIPT scene 6 and its call to action. */
export const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World i={16} />
      <Full><div style={{position: 'absolute', inset: 0, background: C.night, opacity: 0.9 * lin(f, 0, 14)}} /></Full>
      <div style={{position: 'absolute', top: 110, left: 230, opacity: lin(f, 6, 16), scale: String(0.92 + 0.08 * glide(f, 6))}}><Logo w={620} /></div>
      <Heads dark top={620} size={165} mark={2} items={[['don’t optimise only for', 'Today', 0, at(16, 'today')], ['prepare for', 'Tomorrow', at(16, 'prepare'), at(16, 'tomorrow')], ['prepare for modern', 'Discovery', at(16, 'discovery') - 1, at(16, 'discovery') + 2]]} />
      <CommentBox word="SEARCH" from={at(16, 'comment')} typeAt={at(16, 'search', 1)} />
    </AbsoluteFill>
  );
};
