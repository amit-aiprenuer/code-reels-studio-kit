import React from 'react';
import {Full} from '../../kit/lift';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, Cursor, card, center, fontFamily, lin, tw} from '../../kit/theme';
import {DotDraw, Pill, glide, hop, serif, snap, speedBlur} from '../../kit/motion';
import {CommentBox, Heads, Note, abs, big, mix, wordTimer} from '../../kit/service';
import {Logo} from '../Branding/Scenes';
import {Art, CREAM, Kind, LILAC, Moon, PEACH, PLUM, ROSE, World} from './feed';
import voice from './voice.json';

const at = wordTimer(voice);
const txt = (size: number, weight = 700, color: string = C.navy): React.CSSProperties => ({fontFamily, fontSize: size, fontWeight: weight, color, letterSpacing: '-0.02em', lineHeight: 1.2});
const typed = (t: string, f: number, a: number, speed = 1.4) => t.slice(0, Math.max(0, Math.floor((f - a) * speed)));
const Rise: React.FC<{a: number; box: [number, number, number, number]; from?: [number, number]; children?: React.ReactNode; style?: React.CSSProperties}> = ({a, box, from = [0, 220], children, style}) => {
  const f = useCurrentFrame();
  const p = glide(f, a);
  return <div style={{...card, ...abs(...box), boxSizing: 'border-box', opacity: lin(f, a, a + 7), translate: `${(1 - p) * from[0]}px ${(1 - p) * from[1]}px`, filter: speedBlur((x) => (from[0] + from[1]) * glide(x, a), f, 0.1, 10), ...style}}>{children}</div>;
};
const Tick: React.FC<{size: number; on?: number}> = ({size, on = 1}) => <span style={{...center, display: 'inline-flex', width: size, height: size, borderRadius: size, background: C.cyan, scale: String(on), flexShrink: 0}}><svg width={size * 0.56} height={size * 0.56} viewBox="0 0 20 20" fill="none" stroke={C.night} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11 L8 16 L17 5" /></svg></span>;
const Line: React.FC<{w: number | string; h?: number; c?: string}> = ({w, h = 20, c = C.grey}) => <div style={{width: w, height: h, borderRadius: h, background: c}} />;
const Avatar: React.FC<{size: number}> = ({size}) => <span style={{...center, display: 'inline-flex', width: size, height: size, borderRadius: size, background: PLUM, flexShrink: 0}}><Moon size={size * 0.6} /></span>;
const Who: React.FC<{l: string; c: string; size?: number}> = ({l, c, size = 84}) => <span style={{...center, display: 'inline-flex', width: size, height: size, borderRadius: size, background: c, flexShrink: 0, ...txt(size * 0.48, 900, C.night)}}>{l}</span>;
const HEART = 'M50 86 C10 58 8 30 28 20 C40 14 48 24 50 32 C52 24 60 14 72 20 C92 30 90 58 50 86 Z';
const SAVE = 'M26 12 H74 V88 L50 66 L26 88 Z';
const EYE = 'M8 50 C26 20 74 20 92 50 C74 80 26 80 8 50 Z M50 38 A12 12 0 1 1 49.9 38';

/** 1. SCRIPT scene 1: the feed flies past and stops on one distinct post. */
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const q = [at(0, 'noticing'), at(0, 'engaging'), at(0, 'remembering')];
  const feed: Kind[] = ['sale', 'blur', 'quote', 'cat', 'sale', 'waves'];
  const P = 700;
  const sc = (x: number) => hop(x, [[-30, 0], [-4, P * 0.45], [14, P * 1.5], [32, P * 2.6], [48, P * 3.7], [q[0] - 14, P * 5]], glide);
  const out = glide(f, q[0] - 2);
  return (
    <AbsoluteFill>
      <World i={0} />
      <Heads dark out top={118} size={165} mark={3} items={[['your audience', 'Scrolls', -24, 2], ['is your brand', 'Noticed?', at(0, 'are'), q[0]], ['do people', 'Engage?', q[1] - 3, q[1]], ['do they', 'Remember?', at(0, 'or') - 2, q[2]]]} />
      <div style={{...abs(200, 430, 680, 1020), borderRadius: 88, background: '#02090F', padding: 20, boxSizing: 'border-box', boxShadow: '0 50px 120px rgba(0,0,0,.6)', border: '3px solid #38506B'}}>
        <div style={{position: 'relative', height: '100%', borderRadius: 68, overflow: 'hidden', background: '#fff'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 30, translate: `0 ${-sc(f)}px`, filter: speedBlur(sc, f, 0.09, 14)}}>
            {feed.map((k, i) => <div key={i} style={{height: P}}><div style={{display: 'flex', alignItems: 'center', gap: 20, height: 96, padding: '0 30px', ...txt(36, 800)}}>{i === 5 ? <Avatar size={66} /> : <span style={{width: 66, height: 66, borderRadius: 66, background: C.grey}} />}{i === 5 ? 'Luna Hair Studio' : <Line w={220} h={24} />}</div><Art kind={k} w={636} h={560} /></div>)}
            <div style={{padding: '22px 30px', ...txt(42, 800)}}>Soft waves in three steps</div>
          </div>
        </div>
      </div>
      {(['Notice', 'Engage', 'Remember'] as const).map((l, i) => f >= q[0] - 6 ? <div key={l} style={{...center, position: 'absolute', left: 800 - 6, top: 590 + i * 240, width: 190, height: 190, borderRadius: 190, background: f >= q[i] ? C.cyan : '#17304A', border: `6px solid ${f >= q[i] ? '#fff' : '#38506B'}`, boxSizing: 'border-box', scale: String(out * (1 + 0.14 * Math.sin(Math.PI * lin(f, q[i], q[i] + 12)))), boxShadow: '0 20px 50px rgba(0,0,0,.4)'}}>{f >= q[i] ? <DotDraw at={q[i] - 6} size={110} color={C.night} paths={[[EYE], [HEART], [SAVE]][i]} /> : <span style={{...txt(80, 900, '#7E99B4')}}>?</span>}</div> : null)}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 2. A tear-off calendar: a blurry photo, a sale, then empty weeks and a question nobody answers. */
export const Gaps: React.FC = () => {
  const f = useCurrentFrame();
  const [mo, th, no, wk, qu, nob] = [at(1, 'monday'), at(1, 'thursday'), at(1, 'nothing'), at(1, 'weeks'), at(1, 'question'), at(1, 'nobody')];
  const pages: [string, Kind | null, number][] = [['Monday', 'blur', -10], ['Thursday', 'sale', th - 4], ['Week 1', null, no - 2], ['Week 2', null, at(1, 'three') - 2], ['Week 3', null, wk]];
  const up = glide(f, qu - 6);
  return (
    <AbsoluteFill>
      <World i={1} />
      <Heads dark out top={118} size={165} items={[['on Monday, a', 'Blurry photo', 0, at(1, 'blurry')], ['on Thursday, a', 'Sale', th - 2, at(1, 'sale')], ['then', 'Nothing', at(1, 'then') - 2, no], ['for', 'Three weeks', at(1, 'for'), at(1, 'three')], ['and a question', 'Unanswered', at(1, 'and'), nob]]} />
      <div style={{...abs(190, 470, 700, 860), perspective: 1800, scale: String(1 - 0.34 * up), translate: `0 ${-up * 190}px`}}>
        {pages.map(([d, k, a], i) => {
          const gone = i < 4 ? tw(f, pages[i + 1][2], pages[i + 1][2] + 12) : 0;
          return <div key={d} style={{...card, position: 'absolute', inset: 0, zIndex: 10 - i, overflow: 'hidden', borderRadius: 40, transformOrigin: '50% 0', transform: `rotateX(${gone * 80}deg)`, opacity: 1 - lin(gone, 0.35, 0.8), visibility: f >= a - 14 ? 'visible' : 'hidden'}}>
            <div style={{...center, height: 180, background: k ? PLUM : '#7C8CA0', ...txt(92, 900, '#fff')}}>{d}</div>
            <div style={{...center, height: 680, background: k ? '#fff' : '#F1F4F7'}}>{k ? <div style={{borderRadius: 30, overflow: 'hidden', filter: k === 'blur' ? 'blur(7px)' : undefined}}><Art kind={k} w={560} h={560} /></div> : <div style={{...center, width: 520, height: 420, borderRadius: 40, border: '8px dashed #C3CEDA', ...txt(64, 800, '#8FA0B3')}}>No posts</div>}</div>
          </div>;
        })}
        <div style={{position: 'absolute', left: 130, right: 130, top: -26, display: 'flex', justifyContent: 'space-between', zIndex: 20}}>{[0, 1].map((n) => <span key={n} style={{width: 34, height: 70, borderRadius: 20, background: '#B9C7D6'}} />)}</div>
      </div>
      {f >= qu - 6 ? <Rise a={qu - 6} box={[100, 1050, 880, 250]} style={{display: 'flex', alignItems: 'center', gap: 34, padding: '0 44px', borderRadius: 60}}><Who l="A" c={PEACH} size={120} /><div><div style={txt(40, 700, C.slate)}>Ana commented</div><div style={txt(56, 900)}>Are you open Saturday?</div></div></Rise> : null}
      <div style={{position: 'absolute', right: 120, top: 1262, zIndex: 3}}><Pill at={nob} tone="bad" size={50}>No reply</Pill></div>
      <Note dark />
    </AbsoluteFill>
  );
};

/** 3. SCRIPT scene 2: the salon's sign loses light with each problem while people walk past. */
export const Fade: React.FC = () => {
  const f = useCurrentFrame();
  const hits = [at(2, 'inconsistent'), at(2, 'generic'), at(2, 'unclear')];
  const [we, le, un] = [at(2, 'weaken'), at(2, 'leave'), at(2, 'unexplored')];
  const flick = hits.reduce((a, h) => a - 0.17 * lin(f, h, h + 3) - (f > h && f < h + 12 && (f - h) % 4 < 2 ? 0.25 : 0), 1) - 0.34 * lin(f, we, we + 14);
  const lit = Math.max(0.1, flick);
  return (
    <AbsoluteFill>
      <World i={2} />
      <Heads dark out top={118} size={155} items={[['the posting is', 'Inconsistent', -4, hits[0] + 2], ['the creatives are', 'Generic', hits[1] - 3, hits[1]], ['the message is', 'Unclear', at(2, 'and'), hits[2]], ['this can weaken', 'Recognition', we - 3, at(2, 'recognition')], ['and leave opportunities', 'Unexplored', le - 2, un]]} />
      <div style={{...center, ...abs(110, 450, 860, 460), borderRadius: 60, background: '#150F2B', border: '6px solid #35284F', boxSizing: 'border-box', gap: 40, boxShadow: `0 0 ${130 * lit}px rgba(255,170,130,${0.6 * lit})`}}>
        <div style={{opacity: lit, display: 'flex', alignItems: 'center', gap: 44, filter: `drop-shadow(0 0 ${26 * lit}px rgba(255,180,140,.9))`}}><Moon size={230} c="#FFD0B5" /><div><div style={{fontFamily: serif, fontStyle: 'italic', fontWeight: 600, fontSize: 190, lineHeight: 0.95, color: '#FFE3D3'}}>Luna</div><div style={{...txt(58, 800, '#FFC9AE'), marginTop: 14}}>Hair Studio</div></div></div>
      </div>
      {['Random days', 'Same as others', 'Mixed message'].map((t, i) => <div key={t} style={{position: 'absolute', left: [80, 600, 330][i], top: [890, 890, 1010][i], zIndex: 3}}><Pill at={hits[i]} tone="bad" size={48}>{t}</Pill></div>)}
      <svg width="1080" height="330" style={{position: 'absolute', left: 0, top: 1120}}>
        <path d="M0 312 H1080" stroke="#38506B" strokeWidth="6" />
        {Array.from({length: 6}, (_, n) => { const x = ((n * 230 + f * 5.2) % 1380) - 150; return <g key={n} transform={`translate(${x} ${Math.abs(Math.sin(f / 5 + n)) * -9})`} opacity={0.55 + 0.45 * lin(f, le, le + 8)}><circle cx="0" cy="76" r="40" fill={['#8ED8FF', LILAC, PEACH][n % 3]} /><path d="M-58 226 C-58 154 -40 128 0 128 S58 154 58 226 Z" fill={['#8ED8FF', LILAC, PEACH][n % 3]} /><path d={`M-22 226 L${-22 + Math.sin(f / 5 + n) * 24} 306 M22 226 L${22 - Math.sin(f / 5 + n) * 24} 306`} stroke={['#8ED8FF', LILAC, PEACH][n % 3]} strokeWidth="26" strokeLinecap="round" /></g>; })}
      </svg>
      <Note dark />
    </AbsoluteFill>
  );
};

/** 4. SCRIPT scene 3: four tracks that keep playing, then a presence and a relationship. */
export const Tracks: React.FC = () => {
  const f = useCurrentFrame();
  const a = [at(3, 'planning'), at(3, 'creation'), at(3, 'publishing'), at(3, 'monitoring')];
  const [bu, pr, me, rel] = [at(3, 'to'), at(3, 'presence'), at(3, 'meaningful'), at(3, 'relationships')];
  const s = glide(f, bu - 4);
  const col = [C.blue, ROSE, '#9A7BE0', C.cyan];
  return (
    <AbsoluteFill>
      <World i={3} />
      <Heads out top={118} size={150} mark={2} items={[['social media management is', 'Ongoing', 0, at(3, 'ongoing')], ['it builds a consistent', 'Presence', bu, pr], ['and meaningful', 'Relationships', at(3, 'and', 1), rel]]} />
      {['Planning', 'Creation', 'Publishing', 'Monitoring'].map((l, i) => { const h = mix(214, 128, s), y = mix(450, 440, s) + i * (h + mix(24, 14, s)); const on = f >= a[i]; return <Rise key={l} a={i * 3 - 2} box={[80, y, 920, h]} from={[i % 2 ? 260 : -260, 0]} style={{borderRadius: 40, overflow: 'hidden', borderWidth: 5, borderColor: on ? col[i] : C.grey}}>
        <div style={{...center, position: 'absolute', left: 0, top: 0, bottom: 0, zIndex: 1, width: 330, background: on ? col[i] : '#EEF2F6', ...txt(54, 900, on ? C.night : '#8FA0B3')}}>{l}</div>
        <div style={{position: 'absolute', left: 330, right: 0, top: 0, bottom: 0, overflow: 'hidden', background: '#fff'}}>{on ? Array.from({length: 9}, (_, n) => { const x = ((n * 130 - (f - a[i]) * 4.2) % 1170 + 1170) % 1170 - 130; return <span key={n} style={{position: 'absolute', left: x, top: '24%', width: 100 - ((n * i) % 3) * 14, height: '52%', borderRadius: 18, background: col[i], opacity: 0.4 + 0.3 * ((n + i) % 3)}} />; }) : null}</div>
      </Rise>; })}
      {f >= bu ? <Rise a={bu + 2} box={[80, 1024, 920, 400]} style={{borderRadius: 50, background: PLUM, border: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 70px'}}>
        <div style={{...center, flexDirection: 'column', gap: 16}}><span style={{...center, width: 200, height: 200, borderRadius: 200, background: '#432870', border: `8px solid ${PEACH}`, boxSizing: 'border-box'}}><Moon size={110} /></span><span style={txt(46, 900, '#fff')}>Your brand</span></div>
        <svg width="260" height="200" viewBox="0 0 260 200" style={{overflow: 'visible'}}><path d="M0 100 H260" stroke={PEACH} strokeWidth="10" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tw(f, pr, me + 8)} />{f >= rel - 2 ? <g transform={`translate(130 100) scale(${snap(f, rel - 2) * (1 + 0.06 * Math.sin(f / 5))}) translate(-75 -78) scale(1.5)`}><path d={HEART} fill={ROSE} stroke={PLUM} strokeWidth="8" /></g> : null}</svg>
        <div style={{...center, flexDirection: 'column', gap: 16, opacity: 0.25 + 0.75 * lin(f, me, me + 8)}}><span style={{width: 200, height: 200, borderRadius: 200, overflow: 'hidden', border: `8px solid ${PEACH}`, boxSizing: 'border-box'}}><Art kind="curls" w={184} h={184} /></span><span style={txt(46, 900, '#fff')}>Your people</span></div>
      </Rise> : null}
    </AbsoluteFill>
  );
};

/** 5. The weekly cycle as a ring. */
export const Cycle: React.FC = () => {
  const f = useCurrentFrame();
  const w = ['Plan', 'Create', 'Approve', 'Publish', 'Listen', 'Learn'];
  const a = w.map((x) => at(4, x.toLowerCase()));
  const go = at(4, 'go');
  const ang = hop(f, [[-10, 0], ...a.map((t, i) => [t - 3, i * 60] as [number, number]), [go - 4, 720]], glide) - 90;
  const cur = f >= go ? -1 : a.filter((t) => f >= t).length - 1;
  const R = 360, cx = 540, cy = 930;
  const sub = ['Choose the topics', 'Make the posts', 'You say yes', 'On the right day', 'Read the comments', 'Keep what works'];
  return (
    <AbsoluteFill>
      <World i={4} />
      <Heads out top={118} size={165} mark={1} items={[['think of it as a', 'Weekly cycle', 0, at(4, 'weekly')], ['then', 'Go again', at(4, 'then') - 2, go]]} />
      <div style={{...abs(cx - 480, cy - 480, 960, 960), borderRadius: 960, background: 'rgba(255,255,255,.9)', scale: String(0.8 + 0.2 * glide(f, -4)), opacity: lin(f, -4, 5), boxShadow: '0 40px 100px rgba(60,30,100,.2)'}} />
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}><circle cx={cx} cy={cy} r={R} fill="none" stroke="#DDD0F0" strokeWidth="26" /><circle cx={cx} cy={cy} r={R} fill="none" stroke={C.blue} strokeWidth="26" strokeLinecap="round" pathLength={360} strokeDasharray={`${Math.min(360, Math.max(0.01, ang + 90))} 720`} transform={`rotate(-90 ${cx} ${cy})`} /></svg>
      {w.map((l, i) => { const th = ((i * 60 - 90) * Math.PI) / 180; const on = f >= a[i]; return <div key={l} style={{...center, position: 'absolute', left: cx + R * Math.cos(th) - 130, top: cy + R * Math.sin(th) - 54, width: 260, height: 108, borderRadius: 60, background: on ? C.blue : '#EDE5F8', border: '6px solid #fff', boxSizing: 'border-box', ...txt(48, 900, on ? C.night : '#9A8CB5'), scale: String(1 + 0.16 * Math.sin(Math.PI * lin(f, a[i] - 2, a[i] + 12))), boxShadow: on ? '0 14px 34px rgba(0,120,220,.3)' : undefined}}>{l}</div>; })}
      <div style={{position: 'absolute', left: cx + (R - 104) * Math.cos((ang * Math.PI) / 180) - 28, top: cy + (R - 104) * Math.sin((ang * Math.PI) / 180) - 28, width: 56, height: 56, borderRadius: 56, background: C.cyan, border: `7px solid ${C.night}`, boxSizing: 'border-box'}} />
      <div style={{...center, ...abs(cx - 210, cy - 140, 420, 280), textAlign: 'center', ...txt(56, 900)}}>{cur >= 0 ? <span key={cur} style={{scale: String(0.8 + 0.2 * snap(f, a[cur])), opacity: lin(f, a[cur] - 1, a[cur] + 3)}}>{sub[cur]}</span> : f >= go ? <span style={{scale: String(snap(f, go))}}>Every week</span> : <Moon size={150} c={PLUM} />}</div>
    </AbsoluteFill>
  );
};

/** 6. SCRIPT scene 4: five services told as one story post. */
export const Story: React.FC = () => {
  const f = useCurrentFrame();
  const g = at(5, 'create');
  const s = glide(f, g - 6);
  const items: [string, string, number, string][] = [['Content calendars', 'strategic', at(5, 'strategic'), LILAC], ['Premium creatives', 'made for your brand', at(5, 'premium'), PEACH], ['Engaging reels', 'short and clear', at(5, 'engaging'), '#BFE8FF'], ['Captions', 'compelling', at(5, 'compelling'), '#F9C6D3'], ['Publishing plans', 'for each platform', at(5, 'platform-specific'), '#C9F5F0']];
  const pics = [
    <div key="0" style={{display: 'grid', gridTemplateColumns: 'repeat(4, 150px)', gap: 18}}>{Array.from({length: 12}, (_, n) => { const k = ({1: 'waves', 3: 'colour', 4: 'mirror', 6: 'bob', 9: 'chair', 11: 'curls'} as Record<number, Kind>)[n]; const a = items[0][2] + n * 1.4; return <div key={n} style={{width: 150, height: 150, borderRadius: 26, overflow: 'hidden', background: 'rgba(255,255,255,.75)'}}>{k ? <div style={{scale: String(snap(f, a))}}><Art kind={k} w={150} h={150} /></div> : null}</div>; })}</div>,
    <div key="1" style={{position: 'relative', width: 560, height: 520}}>{(['colour', 'bob', 'waves'] as Kind[]).map((k, i) => { const p = glide(f, items[1][2] + i * 4); return <div key={k} style={{position: 'absolute', left: 80, top: 30, width: 400, height: 460, borderRadius: 40, overflow: 'hidden', border: '12px solid #fff', boxSizing: 'border-box', transformOrigin: '50% 120%', rotate: `${(i - 1) * 15 * p}deg`, boxShadow: '0 24px 50px rgba(60,30,60,.25)'}}><Art kind={k} w={400} h={460} /></div>; })}</div>,
    <div key="2" style={{position: 'relative', width: 340, height: 540, borderRadius: 44, overflow: 'hidden', border: '12px solid #fff'}}><div style={{scale: String(1.1 + 0.003 * (f - items[2][2]))}}><Art kind={f < items[2][2] + 12 ? 'curls' : 'bob'} w={340} h={540} /></div><div style={{position: 'absolute', right: 18, top: 18}}><span style={{...center, width: 90, height: 90, borderRadius: 90, background: '#fff', scale: String(snap(f, items[2][2] + 3))}}><svg width="36" height="42" viewBox="0 0 44 50"><path d="M6 4 L42 25 L6 46 Z" fill={C.blue} /></svg></span></div><div style={{position: 'absolute', left: 0, bottom: 0, height: 16, background: C.cyan, width: `${lin(f, items[2][2], items[3][2]) * 100}%`}} /></div>,
    <div key="3" style={{width: 700, minHeight: 330, borderRadius: 44, background: '#fff', padding: 50, boxSizing: 'border-box', ...txt(64, 800)}}>{typed('Soft waves, no heat. Save this for Sunday night.', f, items[3][2], 1.9)}<span style={{color: C.blue}}>|</span></div>,
    <div key="4" style={{display: 'flex', flexDirection: 'column', gap: 24, width: 700}}>{[['Reel', 'Tuesday'], ['Carousel', 'Thursday'], ['Update', 'Saturday']].map(([l, d], i) => <div key={l} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 138, borderRadius: 40, background: '#fff', padding: '0 44px', ...txt(56, 900), opacity: lin(f, items[4][2] + i * 6, items[4][2] + 5 + i * 6), translate: `${(1 - glide(f, items[4][2] + i * 6)) * 160}px 0`}}>{l}<span style={txt(48, 700, C.slate)}>{d}</span></div>)}</div>,
  ];
  return (
    <AbsoluteFill>
      <World i={5} />
      <Heads out top={118} size={165} items={[['at AI Growth Pilot', 'We create', at(5, 'at'), g]]} />
      {f >= g - 6 ? <div style={{...abs(110, 440, 860, 1000), borderRadius: 64, overflow: 'hidden', background: LILAC, opacity: s, boxShadow: '0 50px 110px rgba(50,25,90,.3)'}}>
        {items.map(([t, d, a, c], i) => { const p = i ? glide(f, a - 4) : 1; const gone = i < 4 && f > items[i + 1][2] + 14; return f >= a - 4 && !gone || (!i && f < a) ? <div key={t} style={{position: 'absolute', inset: 0, background: c, translate: `${(1 - p) * 860}px 0`}}><div style={{...center, position: 'absolute', left: 0, right: 0, top: 170, height: 580}}>{f >= a - 4 ? pics[i] : null}</div><div style={{position: 'absolute', left: 0, right: 0, top: 778, textAlign: 'center', opacity: lin(f, a - 3, a + 3)}}><div style={txt(82, 900)}>{t}</div><div style={txt(46, 700, '#4B3E63')}>{d}</div></div></div> : null; })}
        <div style={{position: 'absolute', left: 36, right: 36, top: 30, display: 'flex', gap: 14}}>{items.map(([t, , a], i) => <div key={t} style={{flex: 1, height: 14, borderRadius: 14, background: 'rgba(10,26,44,.18)', overflow: 'hidden'}}><div style={{height: 14, background: C.navy, width: `${lin(f, a, i < 4 ? items[i + 1][2] : a + 45) * 100}%`}} /></div>)}</div>
        <div style={{position: 'absolute', left: 36, top: 66, display: 'flex', alignItems: 'center', gap: 18, ...txt(38, 900)}}><Avatar size={72} />Luna Hair Studio</div>
      </div> : null}
      <div style={{...center, ...abs(120, 560, 840, 660), borderRadius: 70, background: C.night, boxShadow: '0 40px 90px rgba(6,20,35,.35)', opacity: lin(f, 0, 7) * (1 - lin(f, g - 5, g + 3)), scale: String(1 - 0.2 * s)}}><Logo w={700} /></div>
      <Note />
    </AbsoluteFill>
  );
};

/** 7. Four content pillars hold up the feed. */
export const Pillars: React.FC = () => {
  const f = useCurrentFrame();
  const a = [at(6, 'teach'), at(6, 'show'), at(6, 'behind'), at(6, 'talk')];
  const four = at(6, 'four');
  const l = ['Teach', 'Show', 'Behind the scenes', 'Talk'];
  const k: Kind[] = ['waves', 'bob', 'mirror', 'curls'];
  const col = [LILAC, PEACH, '#BFE8FF', '#C9F5F0'];
  const roof = glide(f, a[3] + 8);
  return (
    <AbsoluteFill>
      <World i={6} />
      <Heads out top={118} size={155} mark={4} items={[['we start with four', 'Pillars', 0, at(6, 'pillars')], ['first, we', 'Teach', a[0] - 3, a[0]], ['then we', 'Show', a[1] - 3, a[1]], ['we go', 'Behind the scenes', at(6, 'go') - 2, a[2]], ['and we', 'Talk with people', at(6, 'and'), a[3]]]} />
      <div style={{...center, ...abs(70, 446, 940, 140), background: PLUM, clipPath: 'polygon(6% 0, 94% 0, 100% 100%, 0 100%)', ...txt(58, 900, '#fff'), gap: 24, opacity: lin(f, a[3] + 8, a[3] + 13), translate: `0 ${(1 - roof) * -160}px`}}><Moon size={64} />Your feed</div>
      {l.map((t, i) => { const base = glide(f, four - 6 + i * 3), p = glide(f, a[i] - 4); const h = 150 * base + 640 * p; return <div key={t} style={{position: 'absolute', left: 90 + i * 230, top: 1400 - h, width: 210, height: h, borderRadius: '30px 30px 0 0', background: f >= a[i] - 4 ? col[i] : '#E4DAF2', overflow: 'hidden', boxShadow: '0 20px 50px rgba(60,30,100,.18)', border: '5px solid #fff', boxSizing: 'border-box'}}>{f >= a[i] - 4 ? <><div style={{margin: '18px 15px 0', borderRadius: 24, overflow: 'hidden', width: 170, height: 220}}><Art kind={k[i]} w={170} h={220} /></div><div style={{textAlign: 'center', marginTop: 30, ...txt(i === 2 ? 46 : 52, 900)}}>{t}</div><div style={{textAlign: 'center', marginTop: 16, padding: '0 10px', ...txt(34, 700, '#4B3E63')}}>{['Styling tips', 'Real services', 'Your team at work', 'Answer comments'][i]}</div></> : null}</div>; })}
      <div style={{position: 'absolute', left: 60, top: 1398, width: 960, height: 40, borderRadius: 14, background: PLUM, scale: `${glide(f, four - 8)} 1`}} />
      <Note />
    </AbsoluteFill>
  );
};

/** 8. The same idea changes shape for each platform. */
export const Shapes: React.FC = () => {
  const f = useCurrentFrame();
  const [id, re, ca, up] = [at(7, 'idea'), at(7, 'reel'), at(7, 'carousel'), at(7, 'short')];
  const m = (v: number[]) => hop(f, v.map((x, i) => [[-20, re - 5, ca - 5, up - 5][i], x] as [number, number]), glide);
  const w = m([620, 520, 660, 880]), h = m([360, 880, 660, 420]), cy = 920;
  const cur = f >= up - 5 ? 3 : f >= ca - 5 ? 2 : f >= re - 5 ? 1 : 0;
  const slide = glide(f, ca + 14);
  return (
    <AbsoluteFill>
      <World i={7} />
      <Heads out top={118} size={165} items={[['then', 'One idea', 0, id], ['on this platform, a', 'Reel', re - 4, re], ['here, a', 'Carousel', at(7, 'a', 1), ca], ['and here, a', 'Short update', at(7, 'a', 2), up]]} />
      {[[520, 880], [660, 660], [880, 420]].map(([a, b], i) => <div key={i} style={{...abs(540 - a / 2, cy - b / 2, a, b), borderRadius: 50, border: `5px dashed ${cur === i + 1 ? 'transparent' : '#A98FD0'}`, boxSizing: 'border-box', opacity: 0.7 * lin(f, at(7, 'different'), at(7, 'different') + 10)}} />)}
      <div style={{...abs(540 - w / 2, cy - h / 2, w, h), borderRadius: 50, overflow: 'hidden', background: cur === 0 ? PLUM : '#fff', border: '10px solid #fff', boxSizing: 'border-box', boxShadow: '0 50px 110px rgba(50,25,90,.35)', opacity: lin(f, 0, 7)}}>
        {cur === 0 ? <div style={{...center, height: '100%', padding: 50, textAlign: 'center', fontFamily: serif, fontStyle: 'italic', fontWeight: 600, fontSize: 84, lineHeight: 1.1, color: '#fff'}}>Soft waves, no heat</div>
          : cur === 1 ? <><Art kind="waves" w="100%" h="100%" /><div style={{position: 'absolute', right: 26, top: 26}}><span style={{...center, width: 110, height: 110, borderRadius: 110, background: '#fff', scale: String(snap(f, re))}}><svg width="44" height="50" viewBox="0 0 44 50"><path d="M6 4 L42 25 L6 46 Z" fill={C.blue} /></svg></span></div><div style={{position: 'absolute', left: 24, bottom: 50, whiteSpace: 'nowrap', ...txt(43, 900, '#fff'), background: PLUM, borderRadius: 20, padding: '10px 22px'}}>Soft waves, no heat</div></>
          : cur === 2 ? <><div style={{display: 'flex', translate: `${-slide * 640}px 0`}}>{(['waves', 'scissors'] as Kind[]).map((k, i) => <div key={k} style={{position: 'relative', flexShrink: 0, width: 640, height: 640}}><Art kind={k} w={640} h={640} /><span style={{...center, position: 'absolute', left: 26, top: 26, width: 96, height: 96, borderRadius: 96, background: '#fff', ...txt(54, 900)}}>{i + 1}</span></div>)}</div><div style={{...center, position: 'absolute', left: 0, right: 0, bottom: 26, gap: 14}}>{[0, 1, 2].map((d) => <span key={d} style={{width: 22, height: 22, borderRadius: 22, background: d === Math.round(slide) ? C.blue : '#fff'}} />)}</div></>
          : <div style={{display: 'flex', alignItems: 'center', gap: 40, height: '100%', padding: '0 40px', background: CREAM}}><div style={{width: 280, height: 300, borderRadius: 36, overflow: 'hidden', flexShrink: 0}}><Art kind="waves" w={280} h={300} /></div><div style={txt(58, 900)}>Soft waves, no heat. Ask us how.</div></div>}
      </div>
      <Note />
    </AbsoluteFill>
  );
};

/** 9. The owner approves; the post goes out on time. */
export const Approve: React.FC = () => {
  const f = useCurrentFrame();
  const [ap, go, ti] = [at(8, 'approve'), at(8, 'goes'), at(8, 'time')];
  const press = lin(f, ap + 8, ap + 20);
  const done = press >= 0.5;
  const out = f >= go;
  return (
    <AbsoluteFill>
      <World i={8} />
      <Heads out top={118} size={165} mark={1} items={[['every caption, you', 'Approve', 0, ap], ['and it goes out', 'On time', at(8, 'and'), ti]]} />
      <Rise a={-4} box={[90, 440, 900, 660]} style={{borderRadius: 54, overflow: 'hidden', display: 'flex', borderWidth: 6, borderColor: done ? C.cyan : C.grey, scale: String(1 - 0.03 * Math.sin(Math.PI * press))}}><Art kind="waves" w={400} h={660} /><div style={{flex: 1, padding: '44px 40px'}}><div style={{display: 'flex', alignItems: 'center', gap: 18, ...txt(38, 900)}}><Avatar size={72} />Luna</div><div style={{...txt(56, 800), marginTop: 36}}>Soft waves, no heat. Save this for Sunday night.</div><div style={{marginTop: 40}}>{done ? <Pill at={ap + 14} tone="good" size={42}>Approved</Pill> : <span style={{...txt(40, 800, '#8A6A10'), background: '#FFE9A8', borderRadius: 40, padding: '12px 28px'}}>Waiting for you</span>}</div></div></Rise>
      <div style={{...center, ...abs(290, 1150, 500, 140), borderRadius: 80, background: done ? C.cyan : C.blue, ...txt(60, 900, C.night), opacity: lin(f, 2, 8) * (1 - lin(f, go - 6, go)), scale: String(1 - 0.08 * Math.sin(Math.PI * press))}}>Approve</div>
      {out ? <Rise a={go} box={[90, 1130, 900, 210]} style={{borderRadius: 110, background: C.night, border: 0, display: 'flex', alignItems: 'center', gap: 40, padding: '0 50px 0 36px'}}><svg width="140" height="140" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#fff" stroke={C.cyan} strokeWidth="7" /><path d="M50 50 V22" stroke={C.night} strokeWidth="7" strokeLinecap="round" transform={`rotate(${tw(f, go, ti + 4) * 360} 50 50)`} /><path d="M50 50 V30" stroke={C.blue} strokeWidth="8" strokeLinecap="round" transform={`rotate(${240 + tw(f, go, ti + 4) * 30} 50 50)`} /></svg><div style={{flex: 1, whiteSpace: 'nowrap', ...txt(52, 900, C.ice)}}>Tuesday, 9:00</div>{f >= ti ? <Pill at={ti} tone="good" size={44}>Posted</Pill> : null}</Rise> : null}
      {f < go ? <Cursor x={hop(f, [[0, 1000], [6, 640]], glide)} y={hop(f, [[0, 1640], [6, 1230]], glide)} press={press} /> : null}
      <Note />
    </AbsoluteFill>
  );
};

/** 10. ADDED trend: a real reply, and what the survey says about it. */
export const Reply: React.FC = () => {
  const f = useCurrentFrame();
  const [ge, rr, inn, person, fi, tr, wr] = [at(9, 'get'), at(9, 'reply'), at(9, 'in'), at(9, 'person'), at(9, 'first'), at(9, 'trust'), at(9, 'wrong')];
  const s = glide(f, inn - 4);
  const rows: [string, number, number][] = [['A reply from a real person', 31, person - 8], ['Regular updates', 28, fi + 2], ['A clear timeline', 23, fi + 8]];
  return (
    <AbsoluteFill>
      <World i={9} />
      <Heads out top={118} size={165} mark={1} items={[['and comments get a', 'Real reply', 0, at(9, 'real')], ['in a survey', 'A real person', inn, at(9, 'real', 1)], ['came first for', 'Building trust', at(9, 'ranked'), at(9, 'building')]]} />
      <div style={{opacity: 1 - lin(f, inn - 6, inn + 4), translate: `0 ${-s * 200}px`}}>
        <Rise a={-4} box={[80, 480, 800, 270]} from={[-240, 0]} style={{borderRadius: '70px 70px 70px 16px', display: 'flex', alignItems: 'center', gap: 32, padding: '0 40px'}}><Who l="A" c={PEACH} size={120} /><div><div style={txt(40, 700, C.slate)}>Ana</div><div style={txt(54, 900)}>Are you open Saturday?</div></div></Rise>
        {f >= ge - 2 ? <Rise a={ge - 2} box={[200, 800, 800, 330]} from={[240, 0]} style={{borderRadius: '70px 70px 16px 70px', background: PLUM, border: 0, display: 'flex', alignItems: 'center', gap: 32, padding: '0 40px'}}><div style={{width: 130, height: 130, borderRadius: 130, overflow: 'hidden', flexShrink: 0}}><Art kind="bob" w={130} h={130} /></div><div><div style={txt(40, 700, LILAC)}>Mia, Luna Hair Studio</div><div style={txt(52, 900, '#fff')}>Yes, until four. Shall I save you a chair?</div></div></Rise> : null}
        <div style={{position: 'absolute', left: 210, top: 1170}}><Pill at={rr + 6} tone="good" size={50}>Written by a person</Pill></div>
      </div>
      {f >= inn - 4 ? <Rise a={inn - 4} box={[70, 440, 940, 990]} style={{borderRadius: 54, padding: '46px 50px'}}>
        <div style={txt(48, 900)}>What builds trust when a customer has a problem</div>
        {rows.map(([t, n, a], i) => { const p = tw(f, a, a + 20); const top = i === 0; return <div key={t} style={{marginTop: i ? 34 : 40, opacity: 0.25 + 0.75 * lin(f, a - 4, a + 2)}}><div style={{display: 'flex', justifyContent: 'space-between', ...txt(top ? 52 : 46, top ? 900 : 700)}}>{t}<span style={{opacity: lin(p, 0.5, 1)}}>{n}%</span></div><div style={{height: top ? 90 : 56, marginTop: 14}}><div style={{width: `${(n / 40) * 100 * p}%`, height: '100%', borderRadius: 24, background: top ? C.blue : '#B9A3DD', boxShadow: top && f >= tr && f < wr ? 'inset 0 0 40px rgba(255,255,255,.8)' : undefined}} /></div></div>; })}
        <div style={{position: 'absolute', left: 50, right: 50, bottom: 34}}><Img src={staticFile('FeedRiver/source.jpg')} style={{width: 840, borderRadius: 14, border: `3px solid ${C.grey}`, boxSizing: 'border-box'}} /><div style={{...txt(34, 700, '#41566A'), marginTop: 12}}>Source: Sprout Social pulse survey</div></div>
      </Rise> : null}
      {f < inn ? <Note /> : null}
    </AbsoluteFill>
  );
};

/** 11. SCRIPT scene 5: the same profile, from random posts to a cohesive feed. */
export const Grid: React.FC = () => {
  const f = useCurrentFrame();
  const [lu, ra, co] = [at(10, 'luna'), at(10, 'random'), at(10, 'cohesive')];
  const g = [at(10, 'styling'), at(10, 'service'), at(10, 'behind-the-scenes')];
  const before: Kind[] = ['sale', 'blur', 'cat', 'quote', 'sale', 'blur', 'cat', 'quote', 'sale'];
  const after: Kind[] = ['waves', 'colour', 'mirror', 'bob', 'scissors', 'chair', 'curls', 'colour', 'mirror'];
  const all = f >= g[2] + 12;
  return (
    <AbsoluteFill>
      <World i={10} />
      <Heads out top={118} size={150} items={[['imagine', 'Luna Hair Studio', 0, lu], ['going from', 'Random posts', at(10, 'going'), ra], ['to a', 'Cohesive feed', at(10, 'to'), co], ['with', 'Styling tips', at(10, 'with'), g[0]], ['and', 'Services', g[1] - 3, g[1]], ['and', 'Behind the scenes', at(10, 'and'), g[2]]]} />
      <Rise a={-2} box={[100, 430, 880, 1016]} style={{borderRadius: 54, overflow: 'hidden', borderWidth: 6, borderColor: all ? C.cyan : C.grey, boxShadow: all ? '0 0 90px rgba(0,200,255,.45)' : card.boxShadow}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 28, height: 156, padding: '0 36px', background: PLUM}}><span style={{...center, width: 110, height: 110, borderRadius: 110, background: '#432870', border: `6px solid ${PEACH}`, boxSizing: 'border-box'}}><Moon size={60} /></span><div><div style={txt(50, 900, '#fff')}>Luna Hair Studio</div><div style={txt(34, 700, LILAC)}>{f >= co ? 'Hair that feels like you' : 'Hair stuff and more'}</div></div></div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, padding: '16px 16px 0'}}>{before.map((b, n) => { const c = n % 3, r = Math.floor(n / 3); const p = tw(f, g[c] - 6 + r * 5, g[c] + 8 + r * 5); return <div key={n} style={{height: 232, perspective: 1200, rotate: `${(1 - p) * [-2, 3, -1, 2, -3, 2, 3, -2, 1][n] * (1 - tw(f, co, co + 10))}deg`}}><div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${p * 180}deg)`}}>{([b, after[n]] as Kind[]).map((k, s) => <div key={s} style={{position: 'absolute', inset: 0, borderRadius: 26, overflow: 'hidden', backfaceVisibility: 'hidden', transform: s ? 'rotateY(180deg)' : undefined}}><Art kind={k} w="100%" h="100%" /></div>)}</div></div>; })}</div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, padding: '10px 16px'}}>{['Tips', 'Services', 'Backstage'].map((t, i) => <div key={t} style={{...center, height: 82, borderRadius: 50, background: [LILAC, PEACH, '#BFE8FF'][i], ...txt(40, 900), opacity: lin(f, g[i], g[i] + 5), scale: String(snap(f, g[i]))}}>{t}</div>)}</div>
      </Rise>
      <div style={{position: 'absolute', right: 50, top: 404, rotate: '6deg', zIndex: 3, opacity: 1 - lin(f, co - 4, co + 4)}}><Pill at={ra} tone="bad" size={50}>Before</Pill></div>
      <div style={{position: 'absolute', right: 50, top: 404, rotate: '6deg', zIndex: 3}}><Pill at={g[2] + 14} tone="good" size={50}>After</Pill></div>
      <Note />
    </AbsoluteFill>
  );
};

/** 12. SCRIPT scene 5: a steady publishing rhythm. */
export const Rhythm: React.FC = () => {
  const f = useCurrentFrame();
  const [su, pl, pu, rh] = [at(11, 'supported'), at(11, 'planned'), at(11, 'publishing'), at(11, 'rhythm')];
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const post: Record<number, [Kind, number]> = {1: ['waves', su], 3: ['colour', pl], 5: ['mirror', pu]};
  return (
    <AbsoluteFill>
      <World i={11} />
      <Heads out top={118} size={165} mark={0} items={[['a planned publishing', 'Rhythm', 0, rh]]} />
      <Rise a={-4} box={[60, 440, 960, 980]} style={{borderRadius: 54}}>
        <div style={{position: 'absolute', left: 44, top: 36, display: 'flex', alignItems: 'center', gap: 20, ...txt(46, 900)}}><Avatar size={80} />Every week</div>
        <svg width="950" height="200" style={{position: 'absolute', left: 0, top: 160}}><path d="M40 150 H910" stroke="#DDD0F0" strokeWidth="8" strokeLinecap="round" /><path d={`M40 150 ${days.map((_, d) => { const x = 105 + d * 122; const h = post[d] ? 120 * snap(f, post[d][1]) : 10; return `L${x - 34} 150 Q${x} ${150 - h * 1.7} ${x + 34} 150`; }).join(' ')} L910 150`} fill="none" stroke={C.blue} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tw(f, 0, rh)} /></svg>
        {days.map((d, i) => { const q = post[i]; const p = q ? glide(f, q[1]) : 0; return <div key={i} style={{position: 'absolute', left: 46 + i * 122, top: 372, width: 112}}><div style={{...center, height: 84, borderRadius: 30, background: q && f >= q[1] ? C.blue : '#EDE5F8', ...txt(46, 900)}}>{d}</div>{q ? <div style={{position: 'relative', zIndex: 2, left: -34, marginTop: 30, width: 180, height: 250, borderRadius: 32, overflow: 'hidden', border: '8px solid #fff', boxSizing: 'border-box', boxShadow: '0 20px 44px rgba(60,30,100,.25)', opacity: lin(f, q[1], q[1] + 4), translate: `0 ${(1 - p) * -260}px`}}><Art kind={q[0]} w="100%" h="100%" /></div> : null}</div>; })}
        <div style={{position: 'absolute', left: 44, right: 44, top: 780, height: 150, borderRadius: 75, background: PLUM, display: 'flex', alignItems: 'center', gap: 28, padding: '0 36px', opacity: lin(f, rh + 6, rh + 12), translate: `0 ${(1 - glide(f, rh + 6)) * 80}px`}}><Who l="A" c={PEACH} size={92} /><span style={{flex: 1, ...txt(46, 800, '#fff')}}>Saved this for Sunday!</span><Tick size={70} on={snap(f, rh + 16)} /></div>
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
      <Heads dark top={620} size={155} mark={2} items={[['a social presence people', 'Recognise', 0, at(12, 'recognise')], ['and', 'Remember', at(12, 'and') - 1, at(12, 'remember')], ['show up with', 'Purpose', at(12, 'show') - 3, at(12, 'purpose')]]} />
      <CommentBox word="SOCIAL" from={at(12, 'comment')} typeAt={at(12, 'social', 1)} />
    </AbsoluteFill>
  );
};
