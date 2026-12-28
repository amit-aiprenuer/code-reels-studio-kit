import React from 'react';
import {Full} from '../../kit/lift';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, Cursor, card, center, fontFamily, lin, tw} from '../../kit/theme';
import {Odometer, Pill, glide, hop, snap, speedBlur} from '../../kit/motion';
import {CommentBox, Heads, Note, abs, big, mix, wordTimer} from '../../kit/service';
import {Logo} from '../Branding/Scenes';
import {AdArt, CLAY, Face, HONEY, INK, Item, Lamp, Nest, PLUM, SAGE, Who, World} from './room';
import voice from './voice.json';

const at = wordTimer(voice);
const txt = (size: number, weight = 700, color: string = C.navy): React.CSSProperties => ({fontFamily, fontSize: size, fontWeight: weight, color, letterSpacing: '-0.02em', lineHeight: 1.2});
const Rise: React.FC<{a: number; box: [number, number, number, number]; from?: [number, number]; children?: React.ReactNode; style?: React.CSSProperties}> = ({a, box, from = [0, 220], children, style}) => {
  const f = useCurrentFrame();
  const p = glide(f, a);
  return <div style={{...card, ...abs(...box), boxSizing: 'border-box', opacity: lin(f, a, a + 7), translate: `${(1 - p) * from[0]}px ${(1 - p) * from[1]}px`, filter: speedBlur((x) => (from[0] + from[1]) * glide(x, a), f, 0.1, 10), ...style}}>{children}</div>;
};
const Tick: React.FC<{size: number; on?: number; bad?: boolean}> = ({size, on = 1, bad}) => <span style={{...center, display: 'inline-flex', width: size, height: size, borderRadius: size, background: bad ? C.red : C.cyan, scale: String(on), flexShrink: 0}}><svg width={size * 0.56} height={size * 0.56} viewBox="0 0 20 20" fill="none" stroke={bad ? '#fff' : C.night} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d={bad ? 'M4 4 L16 16 M16 4 L4 16' : 'M3 11 L8 16 L17 5'} /></svg></span>;
const Coin: React.FC<{s: number}> = ({s}) => <span style={{...center, width: s, height: s, borderRadius: s, background: HONEY, border: `${s * 0.1}px solid #C98A1F`, boxSizing: 'border-box', ...txt(s * 0.52, 900, '#8A5A10')}}>$</span>;
const Tag: React.FC<{children: React.ReactNode; c?: string; bg?: string; s?: number}> = ({children, c = C.navy, bg = '#fff', s = 34}) => <span style={{...txt(s, 800, c), background: bg, borderRadius: s * 1.4, padding: `${s * 0.24}px ${s * 0.7}px`, whiteSpace: 'nowrap'}}>{children}</span>;
const Phone: React.FC<{box: [number, number, number, number]; a?: number; glow?: string; children: React.ReactNode}> = ({box, a = -6, glow, children}) => <Rise a={a} box={box} style={{borderRadius: 64, border: `14px solid #0C1826`, background: '#F4F6F8', overflow: 'hidden', boxShadow: glow ? `0 0 0 6px ${glow}, 0 0 90px ${glow}88` : '0 34px 80px rgba(0,0,0,.45)'}}>{children}</Rise>;
/** A plain post in a feed, with nobody's real content. */
const Post: React.FC<{c: string; h?: number; k?: number}> = ({c, h = 330, k = 0}) => <div style={{background: '#fff', borderRadius: 26, overflow: 'hidden', marginBottom: 22}}><div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px'}}><span style={{width: 44, height: 44, borderRadius: 44, background: c}} /><span style={{width: 150 + (k % 3) * 30, height: 16, borderRadius: 9, background: '#D3DBE2'}} /></div><div style={{height: h, background: c, position: 'relative'}}><svg width="100%" height="100%" viewBox="0 0 100 60" preserveAspectRatio="xMidYMid slice">{k % 3 === 0 ? <path d="M0 60 L30 24 L52 44 L72 18 L100 52 V60 Z" fill="#fff" opacity=".45" /> : k % 3 === 1 ? <g fill="#fff" opacity=".45"><circle cx="36" cy="32" r="14" /><circle cx="64" cy="32" r="14" /></g> : <rect x="24" y="14" width="52" height="34" rx="6" fill="#fff" opacity=".45" />}</svg></div></div>;
const LampAd: React.FC<{h: number; on?: number; tag?: string}> = ({h, on = 1, tag = 'Sponsored'}) => <div style={{background: '#fff', borderRadius: 26, overflow: 'hidden', marginBottom: 22}}><div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px', height: 72, boxSizing: 'border-box'}}><Nest size={48} /><div><div style={txt(27, 900)}>BrightNest</div><div style={txt(21, 700, C.slate)}>{tag}</div></div></div><div style={{height: h}}><AdArt kind="lamp" on={on} zoom={1.05} /></div></div>;

/** 1. SCRIPT scene 1: a feed racing by with many people around it, and one shop passing unseen. */
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const [sc, ho, di, bu] = [at(0, 'scroll'), at(0, 'how'), at(0, 'discovering'), at(0, 'business')];
  const cols = ['#7FB4D9', '#E0A08A', '#9CC8A5', '#C3A8DB', '#E8C56E'];
  const y = f * 9 + 26 * Math.max(0, f - sc) - 24 * Math.max(0, f - di);
  const ww: Who[] = ['home', 'fan', 'dad', 'gran', 'teen'];
  return (
    <AbsoluteFill>
      <World i={0} />
      <Heads dark out top={118} size={160} mark={3} items={[['', 'Thousands', -40, -30], ['of people', 'Scroll', sc - 6, sc], ['through', 'Social media', at(0, 'through'), at(0, 'social')], ['how many are', 'Finding you?', ho, bu]]} />
      {[0, 1].map((side) => <div key={side} style={{position: 'absolute', left: side ? 856 : 64, top: 440, width: 160, height: 1000, overflow: 'hidden', maskImage: 'linear-gradient(transparent, #000 12%, #000 88%, transparent)'}}>{Array.from({length: 8}, (_, i) => { const p = ((i * 190 + f * (side ? 3.4 : 2.7)) % 1520) - 180; return <div key={i} style={{position: 'absolute', left: 10 + (i % 2) * 14, top: 1000 - p}}><Face who={ww[(i + side * 2) % 5]} size={136} /></div>; })}</div>)}
      <Phone a={-40} box={[265, 440, 550, 990]} glow={f >= ho ? C.blue : undefined}>
        <div style={{position: 'absolute', left: 18, right: 18, top: 0}}>{Array.from({length: 6}, (_, i) => { const p = i * 424 - (y % 2544); const top = p < -424 ? p + 2544 : p; return <div key={i} style={{position: 'absolute', left: 0, right: 0, top}}><Post c={cols[i % 5]} k={i} /></div>; })}</div>
        {f >= di - 8 ? <div style={{position: 'absolute', left: 18, right: 18, top: mix(1000, 250, glide(f, di - 8)), scale: String(1 + 0.03 * Math.sin((f - di) / 6)), boxShadow: '0 20px 60px rgba(0,0,0,.4)', borderRadius: 26}}><LampAd h={390} on={f >= bu ? 1 : 0} /></div> : null}
      </Phone>
      {f >= bu ? <div style={{...center, position: 'absolute', left: 730, top: 610, width: 170, height: 170, borderRadius: 170, background: C.cyan, ...txt(110, 900, C.night), scale: String(snap(f, bu) * (1 + 0.05 * Math.sin(f / 5))), zIndex: 4}}>?</div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 2. The same lamp for two people: one scrolls past, one stops. */
export const Two: React.FC = () => {
  const f = useCurrentFrame();
  const [la, fo, sp, so, li, st] = [at(1, 'lamp'), at(1, 'football'), at(1, 'scrolls'), at(1, 'someone'), at(1, 'living'), at(1, 'stops')];
  const inn = glide(f, la - 6);
  const past = tw(f, sp, sp + 16);
  return (
    <AbsoluteFill>
      <World i={1} />
      <Heads dark out top={118} size={165} mark={2} items={[['one lamp', 'Two people', 0, at(1, 'two')], ['a football fan', 'Scrolls past', at(1, 'a'), sp], ['planning a new living room? they', 'Stop', so, st]]} />
      {([['fan', 60, f >= fo && f < so, '#1F7A4D', 'Loves football'], ['home', 555, f >= so, C.cyan, 'New living room']] as [Who, number, boolean, string, string][]).map(([w, x, hot, c, t], i) => <React.Fragment key={w}>
        <Phone a={-6 + i * 4} box={[x, 660, 465, 770]} glow={hot ? (i ? C.cyan : '#5B7387') : undefined}><div style={{position: 'absolute', left: 16, right: 16, top: i ? 60 : 60 - past * 900}}><div style={{translate: `0 ${(1 - inn) * 800}px`}}><LampAd h={460} on={i ? lin(f, st, st + 4) : 0} /></div></div>{i ? null : <div style={{position: 'absolute', left: 16, right: 16, top: 960 - past * 900}}><div style={{background: '#fff', borderRadius: 26, overflow: 'hidden'}}><div style={{...txt(30, 900), padding: '18px 20px'}}>Match highlights</div><svg width="100%" height="460" viewBox="0 0 400 460"><rect width="400" height="460" fill="#3F9A5F" /><path d="M200 0 V460 M0 230 H400" stroke="#fff" strokeWidth="6" opacity=".6" /><circle cx="200" cy="230" r="76" fill="none" stroke="#fff" strokeWidth="6" opacity=".6" /><g transform={`translate(${200 + 60 * Math.sin(f / 9)} ${230 - 50 * Math.abs(Math.sin(f / 7))}) rotate(${f * 6})`}><circle r="44" fill="#fff" stroke={INK} strokeWidth="5" /><path d="M0 -18 L17 -5 L10 15 H-10 L-17 -5 Z" fill={INK} /></g></svg></div></div>}
          {i && f >= st ? <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, ...center}}><span style={{...center, gap: 14, background: C.cyan, borderRadius: 50, padding: '14px 38px', ...txt(44, 900, C.night), scale: String(snap(f, st))}}>Tell me more</span></div> : null}</Phone>
        <div style={{position: 'absolute', left: x + 14, top: 452, display: 'flex', alignItems: 'center', gap: 18, zIndex: 3, scale: String(0.8 + 0.2 * snap(f, -4 + i * 5))}}><Face who={w} size={178} ring={hot ? c : '#fff'} />{f >= (i ? li : fo) - 2 ? <span style={{...txt(38, 900), background: '#fff', borderRadius: 28, padding: '14px 24px', width: 180, boxSizing: 'border-box', scale: String(snap(f, (i ? li : fo) - 2))}}>{t}</span> : null}</div>
      </React.Fragment>)}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 3. SCRIPT scene 2: three things missing, and money turning into empty clicks. */
export const Leak: React.FC = () => {
  const f = useCurrentFrame();
  const [ta, cr, op, sp, cl, nv, en] = [at(2, 'targeting'), at(2, 'creative'), at(2, 'optimisation'), at(2, 'spend'), at(2, 'clicks'), at(2, 'never'), at(2, 'enquiries')];
  const it: [string, number, string][] = [['Targeting', ta, 'M50 14 A36 36 0 1 1 49.9 14 M50 32 A18 18 0 1 1 49.9 32 M50 2 V22 M50 78 V98 M2 50 H22 M78 50 H98'], ['Creative', cr, 'M14 82 L70 26 L84 40 L28 94 H14 Z M60 14 L66 4 M84 22 L94 16 M44 18 V6'], ['Improving', op, 'M10 86 L36 58 L54 70 L88 26 M66 24 H90 V48']];
  return (
    <AbsoluteFill>
      <World i={2} />
      <Heads dark out top={118} size={155} mark={4} items={[['without the right', 'Targeting', 0, ta], ['a strong', 'Creative', at(2, 'compelling'), cr], ['and steady', 'Improving', at(2, 'and'), op], ['ad money buys', 'Clicks', at(2, 'ad'), cl], ['but never', 'Enquiries', nv, en]]} />
      {it.map(([t, a, d], i) => <Rise key={t} a={-4 + i * 4} box={[60 + i * 325, 450, 310, 330]} from={[0, -200]} style={{...card, ...center, flexDirection: 'column', gap: 18, borderRadius: 46, background: f >= a ? '#3A1C24' : '#fff', border: `6px solid ${f >= a ? C.red : '#fff'}`, rotate: f >= a ? `${Math.sin((f - a) * 1.3) * 7 * Math.exp(-(f - a) / 7) + (i - 1) * 2}deg` : undefined}}><svg width="130" height="130" viewBox="0 0 100 100" fill="none" stroke={f >= a ? '#FF9C8F' : C.navy} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg><span style={txt(46, 900, f >= a ? '#FFD9D3' : C.navy)}>{t}</span>{f >= a ? <span style={{position: 'absolute', right: -14, top: -18}}><Tick size={84} bad on={snap(f, a)} /></span> : null}</Rise>)}
      <Rise a={6} box={[60, 830, 960, 590]} style={{borderRadius: 50, background: '#101F33', border: '4px solid #2F4560', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 44, top: 34, ...txt(44, 900, '#fff')}}>Ad spend</div><div style={{position: 'absolute', right: 44, top: 34, ...txt(44, 900, f >= cl ? '#fff' : '#4F6880')}}>Clicks</div>
        <svg width="960" height="590" style={{position: 'absolute', inset: 0}}><path d="M40 180 H920 M40 290 H920" stroke="#4F6880" strokeWidth="10" strokeLinecap="round" /><path d="M540 290 h120" stroke="#101F33" strokeWidth="14" /></svg>
        {Array.from({length: 26}, (_, i) => { const q = f - (sp - 4 + i * 6); if (q < 0 || q > 70) return null; const x = Math.min(570, 30 + q * 17), fall = Math.max(0, q - 32); const click = q > 26; return <div key={i} style={{position: 'absolute', left: x, top: 196 + fall * fall * 0.45, opacity: 1 - lin(q, 56, 68), rotate: `${fall * 5}deg`}}>{click ? <svg width="66" height="76" viewBox="0 0 24 28"><path d="M3 2 L3 21 L8 17 L11 25 L15 23 L12 16 H19 Z" fill="#fff" stroke={C.night} strokeWidth="1.6" /></svg> : <Coin s={72} />}</div>; })}
        <div style={{position: 'absolute', right: 44, top: 340, width: 330, height: 200, borderRadius: 34, border: `5px dashed ${f >= en ? C.red : '#4F6880'}`, boxSizing: 'border-box', ...center, flexDirection: 'column', gap: 10}}><svg width="74" height="60" viewBox="0 0 74 60" fill="none" stroke={f >= en ? '#FF9C8F' : '#7F98B0'} strokeWidth="6"><rect x="4" y="4" width="66" height="52" rx="8" /><path d="M6 8 L37 34 L68 8" /></svg><span style={txt(38, 900, f >= en ? '#FFD9D3' : '#7F98B0')}>{f >= en ? 'No enquiries' : 'Enquiries'}</span></div>
      </Rise>
      <Note dark />
    </AbsoluteFill>
  );
};

/** 4. The ad and the page do not match. */
export const Mismatch: React.FC = () => {
  const f = useCurrentFrame();
  const [la, pg, so, pe, le] = [at(3, 'lamp'), at(3, 'page'), at(3, 'sofa'), at(3, 'people'), at(3, 'leave')];
  const go = tw(f, le - 6, le + 22);
  return (
    <AbsoluteFill>
      <World i={3} />
      <Heads dark out top={118} size={165} mark={2} items={[['the ad shows', 'A lamp', 0, la], ['the page shows', 'A sofa', at(3, 'the', 1), so], ['so', 'People leave', at(3, 'so', 1), pe]]} />
      <Phone box={[60, 450, 450, 760]} glow={f < pg ? C.cyan : undefined}><div style={{position: 'absolute', left: 14, right: 14, top: 40}}><LampAd h={440} /></div><div style={{...center, position: 'absolute', left: 30, right: 30, bottom: 30, height: 92, borderRadius: 50, background: C.blue, ...txt(42, 900, C.night), scale: String(1 - 0.1 * Math.sin(Math.PI * lin(f, pg - 10, pg)))}}>See the lamp</div></Phone>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}} fill="none"><path d="M480 1150 C530 1150 510 830 585 830" stroke={f >= so ? C.red : C.ice} strokeWidth="12" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tw(f, pg - 4, pg + 8)} /></svg>
      {f >= pg - 2 ? <Phone a={pg - 2} box={[570, 450, 450, 760]} glow={f >= so ? C.red : undefined}><div style={{...txt(38, 900), padding: '40px 26px 16px'}}>Winter sofa sale</div><div style={{height: 400}}><AdArt kind="sofa" wall="#CFDDE3" zoom={0.95} /></div><div style={{padding: 26, display: 'grid', gap: 16}}>{[300, 220, 260].map((w) => <span key={w} style={{width: w, height: 22, borderRadius: 12, background: '#D3DBE2'}} />)}</div></Phone> : null}
      {f >= so ? <div style={{position: 'absolute', left: 475, top: 720, zIndex: 4}}><Tick size={130} bad on={snap(f, so)} /></div> : null}
      {(['home', 'dad', 'gran'] as Who[]).map((w, i) => <div key={w} style={{position: 'absolute', left: mix(600 + i * 120, -300 - (2 - i) * 40, Math.min(1, Math.max(0, go * 1.4 - i * 0.12))), top: 1245 + Math.abs(Math.sin(f / 4 + i)) * -8 * (go > 0 && go < 1 ? 1 : 0), opacity: lin(f, so - 10 + i * 3, so - 4 + i * 3), zIndex: 3 - i}}><Face who={w} size={180} /></div>)}
      {f >= le + 14 ? <div style={{position: 'absolute', left: 0, right: 0, top: 1290, ...center}}><Pill at={le + 14} tone="bad" size={54}>Gone</Pill></div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 5. SCRIPT scene 3: organic and paid join into one path. */
export const Join: React.FC = () => {
  const f = useCurrentFrame();
  const [or, pa, re, au, bi, op] = [at(4, 'organic'), at(4, 'paid'), at(4, 'reach'), at(4, 'audiences'), at(4, 'interest'), at(4, 'opportunities')];
  const st: [string, number, string, string][] = [['Discover', au, 'the right people see you', C.blue], ['Interest', bi, 'they look closer', HONEY], ['Enquiry', op, 'they ask you', SAGE]];
  return (
    <AbsoluteFill>
      <World i={4} />
      <Heads out top={118} size={155} mark={4} items={[['social media marketing', 'Combines', 0, at(4, 'combines')], ['', 'Organic + paid', or - 4, pa], ['to reach the', 'Right people', re, au], ['and build', 'Interest', at(4, 'build'), bi], ['that creates', 'Opportunities', at(4, 'create'), op]]} />
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}} fill="none" strokeLinecap="round">{[['M290 640 C290 790 540 730 540 860', or, C.blue], ['M790 640 C790 790 540 730 540 860', pa, CLAY]].map(([d, a, c]) => <g key={String(d)}><path d={String(d)} stroke="#fff" strokeWidth="46" opacity={lin(f, Number(a), Number(a) + 4)} /><path d={String(d)} stroke={String(c)} strokeWidth="26" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tw(f, Number(a) + 2, Number(a) + 18)} /></g>)}<path d="M540 860 V1330" stroke="#fff" strokeWidth="46" opacity={lin(f, re - 6, re)} /><path d="M540 860 V1330" stroke={C.cyan} strokeWidth="26" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tw(f, re - 4, op)} /></svg>
      <Rise a={-4} box={[60, 450, 460, 220]} from={[-240, 0]} style={{...center, gap: 24, borderRadius: 50, border: `7px solid ${f >= or ? C.blue : '#fff'}`}}><AdBox kind="vase" /><div><div style={txt(50, 900)}>Organic</div><div style={txt(36, 700, C.slate)}>your posts</div></div></Rise>
      <Rise a={0} box={[560, 450, 460, 220]} from={[240, 0]} style={{...center, gap: 24, borderRadius: 50, border: `7px solid ${f >= pa ? CLAY : '#fff'}`}}><AdBox kind="lamp" /><div><div style={txt(50, 900)}>Paid</div><div style={txt(36, 700, C.slate)}>your ads</div></div></Rise>
      {st.map(([t, a, d, c], i) => { const on = f >= a - 4; return <div key={t} style={{...card, position: 'absolute', left: 170, top: 800 + i * 212, width: 740, height: 180, borderRadius: 90, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 34, paddingLeft: 26, background: '#fff', border: `6px solid ${on ? c : '#fff'}`, opacity: lin(f, 4 + i * 3, 12 + i * 3), scale: String(0.94 + 0.06 * snap(f, a - 4))}}><span style={{...center, width: 124, height: 124, borderRadius: 124, background: on ? c : '#E2E6EA', flexShrink: 0}}>{i === 0 ? <svg width="76" height="60" viewBox="0 0 76 60" fill="none" stroke={C.night} strokeWidth="7"><path d="M4 30 C20 4 56 4 72 30 C56 56 20 56 4 30 Z" /><circle cx="38" cy="30" r="11" fill={C.night} /></svg> : i === 1 ? <svg width="70" height="66" viewBox="0 0 100 94"><path d="M50 88 C8 58 6 28 28 14 C40 8 48 20 50 28 C52 20 60 8 72 14 C94 28 92 58 50 88 Z" fill={C.night} /></svg> : <svg width="74" height="66" viewBox="0 0 74 66" fill="none" stroke={C.night} strokeWidth="7" strokeLinejoin="round"><path d="M5 5 H69 V47 H34 L18 61 V47 H5 Z M20 26 H54" /></svg>}</span><div><div style={txt(58, 900, on ? C.navy : '#8C9BA8')}>{t}</div><div style={txt(38, 700, on ? C.slate : '#9FACB7')}>{d}</div></div></div>; })}
      <Note />
    </AbsoluteFill>
  );
};
const AdBox: React.FC<{kind: 'lamp' | 'vase' | 'sofa' | 'chair'; s?: number}> = ({kind, s = 150}) => <div style={{width: s, height: s, borderRadius: 32, overflow: 'hidden', flexShrink: 0}}><AdArt kind={kind} wall={kind === 'vase' ? '#DDEBDD' : '#EED9C4'} /></div>;

/** 6. Organic keeps people close, sponsored meets new ones. */
export const Kinds: React.FC = () => {
  const f = useCurrentFrame();
  const [or, fo, sp, inr, dk] = [at(5, 'organic'), at(5, 'follow'), at(5, 'sponsored'), at(5, 'introduce'), at(5, "don't")];
  const side = ({x, a, kind, tag, c, foot, who, pa, far}: {x: number; a: number; kind: 'vase' | 'lamp'; tag: string; c: string; foot: string; who: Who[]; pa: number; far?: boolean}) => <>
    <Rise a={x < 300 ? -4 : 2} box={[x, 450, 460, 620]} from={[x < 300 ? -240 : 240, 0]} style={{borderRadius: 48, overflow: 'hidden', border: `8px solid ${f >= a ? c : '#fff'}`}}><div style={{display: 'flex', alignItems: 'center', gap: 16, height: 116, padding: '0 22px'}}><Nest size={68} /><div style={txt(36, 900)}>BrightNest</div></div><div style={{height: 380}}><AdArt kind={kind} wall={kind === 'vase' ? '#DDEBDD' : '#EED9C4'} /></div><div style={{...center, height: 108}}><Tag bg={f >= a ? c : '#E6EAEE'} c={C.night} s={42}>{tag}</Tag></div></Rise>
    <div style={{position: 'absolute', left: x, top: 1120, width: 460, height: 190}}>{who.map((w, i) => { const p = glide(f, pa + i * 5); return <div key={w} style={{position: 'absolute', left: 30 + i * 130, top: far ? mix(260, 0, p) : 0, opacity: lin(f, pa + i * 5, pa + 6 + i * 5), scale: String(far ? 1 : p)}}><Face who={w} size={144} ring={c} /></div>; })}</div>
    <div style={{...center, position: 'absolute', left: x, top: 1310, width: 460, opacity: lin(f, pa + 8, pa + 14)}}><Tag s={42}>{foot}</Tag></div>
  </>;
  return (
    <AbsoluteFill>
      <World i={5} />
      <Heads out top={118} size={155} mark={1} items={[['organic posts keep you', 'Close', 0, at(5, 'close')], ['sponsored ads help you', 'Meet people', sp, at(5, 'people', 1)]]} />
      {side({x: 60, a: or, kind: 'vase', tag: 'Your post', c: '#6FB6FF', foot: 'They follow you', who: ['gran', 'dad', 'teen'], pa: fo - 6})}
      {side({x: 560, a: sp, kind: 'lamp', tag: 'Sponsored', c: HONEY, foot: f >= dk ? 'New to you' : '. . .', who: ['home', 'teen', 'dad'], pa: inr, far: true})}
      <Note />
    </AbsoluteFill>
  );
};

/** 7. The one outside fact: three of ten windows light up. */
export const Windows: React.FC = () => {
  const f = useCurrentFrame();
  const [fo, ww, th, te, br] = [at(6, 'found'), at(6, 'worldwide'), at(6, 'three'), at(6, 'ten'), at(6, 'brands')];
  const lit = [1, 5, 8];
  const ww2: Who[] = ['home', 'dad', 'gran'];
  return (
    <AbsoluteFill>
      <World i={6} />
      <Heads out top={118} size={160} mark={2} items={[['ads do get you', 'Found', 0, fo], ['worldwide, about', '3 in 10', ww, th], ['find brands through', 'Social ads', at(6, 'discover'), at(6, 'social')]]} />
      <Rise a={-4} box={[70, 440, 940, 990]} style={{borderRadius: 54, background: '#22304A', border: '6px solid #fff', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 50, right: 50, top: 50, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 22}}>{Array.from({length: 10}, (_, i) => { const k = lit.indexOf(i), on = k >= 0 && f >= th + k * 6; return <div key={i} style={{height: 270, borderRadius: '80px 80px 14px 14px', background: on ? '#FFE09A' : '#3A4C6E', border: '8px solid #F6EBDD', boxSizing: 'border-box', position: 'relative', overflow: 'hidden', boxShadow: on ? '0 0 60px rgba(255,214,120,.8)' : 'none', opacity: lin(f, i * 1.5 - 4, i * 1.5 + 4), scale: String(on ? 1 + 0.08 * Math.sin(Math.PI * lin(f, th + k * 6, th + k * 6 + 12)) : 1)}}>{on ? <div style={{position: 'absolute', left: 6, bottom: -14}}><Face who={ww2[k]} size={136} ring="#FFE09A" /></div> : <svg width="100%" height="100%" viewBox="0 0 100 180"><path d="M50 0 V180 M0 96 H100" stroke="#F6EBDD" strokeWidth="6" opacity=".6" /></svg>}</div>; })}</div>
        <div style={{position: 'absolute', left: 50, right: 50, top: 650, height: 200, display: 'flex', alignItems: 'center', gap: 36, opacity: lin(f, te - 6, te)}}><Odometer to={30} at={te - 6} frames={24} suffix="%" style={{fontSize: 190, color: HONEY}} /><span style={{...txt(48, 800, '#fff'), flex: 1}}>of adults online discover brands through social ads</span></div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, textAlign: 'center', ...txt(34, 700, '#DCE6F2'), opacity: lin(f, ww + 6, ww + 14)}}>Source: Global Digital Report 2027, Meltwater</div>
        <div style={{...center, position: 'absolute', left: 50, right: 50, top: 650, height: 200, ...txt(62, 900, '#fff'), opacity: lin(f, 4, 12) * (1 - lin(f, te - 14, te - 7))}}>Picture ten adults online</div>
        {f >= br ? <div style={{position: 'absolute', left: 0, right: 0, top: 632, height: 5, background: HONEY, scale: `${tw(f, br, br + 14)} 1`}} /> : null}
      </Rise>
    </AbsoluteFill>
  );
};

/** 8. SCRIPT scene 4: five services hung on the wall as pictures. */
export const Gallery: React.FC = () => {
  const f = useCurrentFrame();
  const g = at(7, 'develop');
  const s = glide(f, g - 4);
  const it: [string, string, number, number, number, number, string, string][] = [
    ['Audience', 'research', at(7, 'audience'), 60, 450, 460, '#BFE0FF', 'M42 14 A28 28 0 1 1 41.9 14 M62 62 L88 88'],
    ['Advertising', 'creatives', at(7, 'advertising'), 560, 450, 460, '#FFD9A8', 'M10 16 H90 V84 H10 Z M10 70 L36 44 L54 62 L68 48 L90 68 M66 34 A6 6 0 1 1 65.9 34'],
    ['Platform', 'targeting', at(7, 'platform-specific'), 60, 790, 460, '#E3D3F4', 'M50 14 A36 36 0 1 1 49.9 14 M50 32 A18 18 0 1 1 49.9 32 M50 50 L88 12'],
    ['Testing', 'A or B', at(7, 'testing'), 560, 790, 460, '#CDEBD6', 'M10 14 H44 V86 H10 Z M56 14 H90 V86 H56 Z M18 50 L25 58 L37 40'],
    ['Performance', 'monitoring', at(7, 'performance'), 160, 1130, 760, '#FFCFC0', 'M10 88 H92 M20 88 V58 M44 88 V40 M68 88 V52 M86 88 V20'],
  ];
  return (
    <AbsoluteFill>
      <World i={7} />
      <Heads out top={118} size={155} items={[['at AI Growth Pilot, we build', 'Campaigns', at(7, 'at'), at(7, 'campaigns')]]} />
      <div style={{...center, ...abs(120, 560, 840, 660), borderRadius: 70, background: C.night, boxShadow: '0 40px 90px rgba(6,20,35,.35)', opacity: lin(f, 0, 7) * (1 - lin(f, g + 14, g + 24)), scale: String(1 - 0.25 * glide(f, g + 12) * s)}}><Logo w={700} /></div>
      {it.map(([a, b, t, x, y, w, c, d], i) => { const q = f - (t - 5); if (q < 0) return null; const sw = Math.sin(q / 4.5) * 13 * Math.exp(-q / 16); return <div key={a} style={{position: 'absolute', left: x, top: y, width: w, height: 310, transformOrigin: '50% 0', rotate: `${sw * (i % 2 ? 1 : -1)}deg`, opacity: lin(q, 0, 5), translate: `0 ${(1 - glide(f, t - 5)) * -160}px`}}><svg width={w} height="60" style={{position: 'absolute', top: 0}} fill="none"><path d={`M${w * 0.3} 56 L${w / 2} 8 L${w * 0.7} 56`} stroke={INK} strokeWidth="6" /><circle cx={w / 2} cy="9" r="9" fill={INK} /></svg><div style={{position: 'absolute', top: 50, left: 0, right: 0, height: 256, boxSizing: 'border-box', border: '16px solid #fff', outline: `6px solid ${INK}`, outlineOffset: -6, borderRadius: 18, background: c, boxShadow: '0 24px 50px rgba(60,40,30,.28)', ...center, gap: 26}}><svg width="118" height="118" viewBox="0 0 100 100" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink: 0}}><path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tw(f, t, t + 20)} /></svg><div><div style={txt(44, 900, INK)}>{a}</div><div style={txt(40, 700, INK)}>{b}</div></div></div></div>; })}
    </AbsoluteFill>
  );
};

/** 9. One goal, and only the channels that fit. */
export const Channels: React.FC = () => {
  const f = useCurrentFrame();
  const [go, re, us, no] = [at(8, 'goal'), at(8, 'really'), at(8, 'use'), at(8, 'not')];
  const rows: [string, string, boolean, string][] = [['Photo feed', 'home ideas every day', true, 'M12 20 H88 V84 H12 Z M50 38 A14 14 0 1 1 49.9 38'], ['Idea boards', 'saved for later', true, 'M12 12 H44 V60 H12 Z M56 12 H88 V40 H56 Z M12 72 H44 V90 H12 Z M56 52 H88 V90 H56 Z'], ['Work network', 'not for sofas', false, 'M10 34 H90 V84 H10 Z M36 34 V18 H64 V34 M10 56 H90'], ['Live gaming', 'not their place', false, 'M24 34 H76 C94 34 96 78 82 78 C72 78 70 66 62 66 H38 C30 66 28 78 18 78 C4 78 6 34 24 34 Z M30 44 V56 M24 50 H36']];
  return (
    <AbsoluteFill>
      <World i={8} />
      <Heads out top={118} size={160} mark={1} items={[['first, one', 'Clear goal', 0, at(8, 'clear')], ['channels your customers', 'Really use', at(8, 'then'), re], ['not', 'Every channel', no, at(8, 'every')]]} />
      <Rise a={-4} box={[70, 440, 940, 210]} from={[0, -200]} style={{borderRadius: 50, background: f >= go ? C.night : '#fff', display: 'flex', alignItems: 'center', gap: 34, padding: '0 44px'}}><svg width="130" height="130" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#fff" stroke={CLAY} strokeWidth="8" /><circle cx="50" cy="50" r="28" fill="none" stroke={CLAY} strokeWidth="8" /><circle cx="50" cy="50" r="11" fill={CLAY} />{f >= go ? <path d={`M50 50 L${mix(160, 82, glide(f, go - 4))} ${mix(-60, 18, glide(f, go - 4))}`} stroke={C.blue} strokeWidth="8" strokeLinecap="round" /> : null}</svg><div><div style={txt(38, 700, f >= go ? '#9DB3C6' : C.slate)}>Goal</div><div style={txt(60, 900, f >= go ? '#fff' : C.navy)}>More people ask us</div></div></Rise>
      {rows.map(([t, d, on, ic], i) => { const a = 8 + i * 4; const done = f >= (on ? us - 4 + i * 5 : no + (i - 2) * 5); const k = on ? snap(f, us - 4 + i * 5) : 0; return <Rise key={t} a={a} box={[70, 680 + i * 188, 940, 170]} from={[i % 2 ? 260 : -260, 0]} style={{borderRadius: 44, display: 'flex', alignItems: 'center', gap: 30, padding: '0 40px', border: `6px solid ${done && on ? C.cyan : '#fff'}`, opacity: lin(f, a, a + 6) * (done && !on ? 0.62 : 1)}}><svg width="92" height="92" viewBox="0 0 100 100" fill="none" stroke={C.navy} strokeWidth="8" strokeLinejoin="round" strokeLinecap="round"><path d={ic} /></svg><div style={{flex: 1}}><div style={txt(52, 900)}>{t}</div><div style={txt(36, 700, C.slate)}>{done || on ? d : ''}</div></div><div style={{width: 150, height: 84, borderRadius: 50, background: done && on ? C.cyan : '#C5CFD8', position: 'relative'}}><span style={{position: 'absolute', top: 8, left: 8 + 66 * Math.min(1, k), width: 68, height: 68, borderRadius: 68, background: '#fff', boxShadow: '0 4px 12px rgba(0,0,0,.3)'}} /></div></Rise>; })}
      <Note />
    </AbsoluteFill>
  );
};

/** 10. Three truly different ideas; the one that works stays. */
export const Ideas: React.FC = () => {
  const f = useCurrentFrame();
  const [ma, cl, st, ke, wo] = [at(9, 'makeover'), at(9, 'close-up'), at(9, 'short'), at(9, 'keep'), at(9, 'works')];
  const win = f >= wo - 4;
  const wipe = 0.5 + 0.42 * Math.sin((f - ma) / 13);
  const art = [
    <div key="m" style={{position: 'absolute', inset: 0}}><AdArt kind="sofa" wall="#C9CDD2" zoom={0.75} /><div style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - wipe * 100}% 0 0)`}}><AdArt kind="sofa" wall="#F0C9A8" zoom={0.75} /><div style={{position: 'absolute', left: 6, bottom: 60}}><Item size={150}><Lamp /></Item></div></div><div style={{position: 'absolute', top: 0, bottom: 0, left: `${wipe * 100}%`, width: 8, background: '#fff'}} /></div>,
    <AdArt key="c" kind="lamp" zoom={2 + 0.25 * Math.sin(f / 22)} />,
    <div key="s" style={{position: 'absolute', inset: 0, background: PLUM, ...center, flexDirection: 'column', gap: 22}}><Face who="home" size={210} /><div style={{...txt(38, 900), background: '#fff', borderRadius: 28, padding: '14px 18px', textAlign: 'center', width: 230}}>“My first real home”</div></div>,
  ];
  return (
    <AbsoluteFill>
      <World i={9} />
      <Heads out top={118} size={160} mark={2} items={[['next, we test', 'Real ideas', 0, at(9, 'ideas')], ['they are', 'All different', at(9, 'that'), at(9, 'different')], ['and we keep', 'What works', at(9, 'and'), wo]]} />
      {(['Makeover', 'Close-up', 'Short story'] as const).map((t, i) => { const a = [ma, cl, st][i] - 5, on = f >= a, best = i === 0; return <Rise key={t} a={-4 + i * 4} box={[60 + i * 325, win && best ? 440 : 470, 310, 780]} style={{borderRadius: 46, overflow: 'hidden', border: `8px solid ${win && best ? C.cyan : '#fff'}`, boxShadow: win && best ? '0 0 90px rgba(0,200,255,.6)' : card.boxShadow, opacity: lin(f, -4 + i * 4, 3 + i * 4) * (win && !best ? 0.6 : 1)}}><div style={{height: 640, position: 'relative', overflow: 'hidden', background: '#E6E0D8'}}>{on ? <div style={{position: 'absolute', inset: 0, scale: String(1.25 - 0.25 * glide(f, a)), opacity: lin(f, a, a + 5)}}>{art[i]}</div> : <div style={{...center, position: 'absolute', inset: 0, ...txt(200, 900, '#C9BFB3')}}>{i + 1}</div>}</div><div style={{...center, height: 124, ...txt(46, 900, on ? C.navy : '#9AA9B6'), whiteSpace: 'nowrap'}}>{t}</div></Rise>; })}
      {[0, 1, 2].map((i) => f >= ke - 4 + i * 3 ? <div key={i} style={{...center, position: 'absolute', left: 60 + i * 325, top: 1290, width: 310, scale: String(snap(f, ke - 4 + i * 3))}}><Tag s={48} bg={win ? (i ? '#E3E8EC' : C.cyan) : '#fff'} c={win && i ? '#6C7F8F' : C.night}>{win ? (i ? 'Pause' : 'Keep') : 'Checking'}</Tag></div> : null)}
      <Note />
    </AbsoluteFill>
  );
};

/** 11. SCRIPT scene 5, before: loose boosted posts fall into a plan. */
export const Plan: React.FC = () => {
  const f = useCurrentFrame();
  const [br, sc, bo, pl, ca] = [at(10, 'brightnest'), at(10, 'scattered'), at(10, 'boosted'), at(10, 'planned'), at(10, 'campaign')];
  const k: ['lamp' | 'sofa' | 'vase' | 'chair', string][] = [['lamp', '#EED9C4'], ['chair', '#D9E4EC'], ['sofa', '#F0E2B8'], ['vase', '#DDEBDD'], ['lamp', '#E3D3E8'], ['chair', '#F3D5C8']];
  const from: [number, number, number][] = [[90, 640, -13], [420, 600, 9], [745, 680, -7], [130, 1050, 11], [470, 1100, -12], [735, 1060, 8]];
  const p0 = tw(f, pl - 8, pl + 14);
  return (
    <AbsoluteFill>
      <World i={10} />
      <Heads out top={118} size={155} mark={2} items={[['imagine', 'BrightNest', 0, br], ['with scattered', 'Boosted posts', at(10, 'replacing'), bo], ['now with a planned', 'Campaign', at(10, 'with'), ca]]} />
      <Rise a={-4} box={[70, 436, 940, 130]} style={{borderRadius: 80, background: INK, border: 0, display: 'flex', alignItems: 'center', gap: 26, padding: '0 28px'}}><Nest size={92} /><span style={txt(50, 900, '#fff')}>BrightNest Interiors</span></Rise>
      <div style={{...abs(50, 600, 980, 830), borderRadius: 54, background: 'rgba(255,255,255,.94)', boxShadow: '0 30px 70px rgba(60,40,30,.25)', opacity: p0}}>{['Show', 'Remind', 'Invite'].map((t, i) => <div key={t} style={{...center, position: 'absolute', left: 30 + i * 313, top: 26, width: 294, height: 88, borderRadius: 50, background: ['#BFE0FF', '#FFE3AE', '#CDEBD6'][i], ...txt(48, 900), scale: String(snap(f, pl + i * 4))}}>{t}</div>)}</div>
      {k.map(([kind, wall], i) => { const p = tw(f, pl - 6 + i * 2, pl + 14 + i * 2); const [x, y, r] = from[i]; const tx = 90 + (i % 3) * 313, ty = 740 + Math.floor(i / 3) * 340; return <div key={i} style={{...card, position: 'absolute', left: mix(x, tx, p), top: mix(y, ty, p) - 90 * Math.sin(Math.PI * p) + Math.sin(f / 12 + i * 2) * 8 * (1 - p), width: 274, height: 316, borderRadius: 34, overflow: 'hidden', rotate: `${r * (1 - p) + Math.sin(f / 15 + i) * 2 * (1 - p)}deg`, opacity: lin(f, 2 + i * 3, 8 + i * 3), zIndex: 2}}><div style={{height: 226}}><AdArt kind={kind} wall={wall} zoom={0.9} /></div><div style={{...center, height: 84}}>{p > 0.5 ? <Tag s={31} bg="#EAF4FF">{['See it', 'Style it', 'Visit us', 'Meet us', 'Compare', 'Ask us'][i]}</Tag> : f >= bo + i * 2 ? <Tag s={31} bg="#E4E7EA" c="#65727E">Boosted</Tag> : null}</div></div>; })}
      <div style={{position: 'absolute', right: 40, top: 530, rotate: '6deg', zIndex: 5, opacity: 1 - lin(f, pl - 8, pl - 2)}}><Pill at={sc + 6} tone="bad" size={50}>Before</Pill></div>
      <div style={{position: 'absolute', right: 40, top: 530, rotate: '6deg', zIndex: 5}}><Pill at={ca} tone="good" size={50}>After</Pill></div>
      <Note />
    </AbsoluteFill>
  );
};

/** 12. SCRIPT scene 5, after: collection, right people, one clear path. */
export const Path: React.FC = () => {
  const f = useCurrentFrame();
  const [co, au, pa, br, en] = [at(11, 'collection'), at(11, 'audiences'), at(11, 'path'), at(11, 'browse'), at(11, 'enquire')];
  const ks = ['lamp', 'chair', 'vase', 'sofa'] as const;
  const press = lin(f, en, en + 10);
  const ev: [string, number][] = [['Ad opened', pa], ['Page viewed', br], ['Question sent', en + 8]];
  return (
    <AbsoluteFill>
      <World i={11} />
      <Heads out top={118} size={155} mark={2} items={[['showcasing its', 'Collection', 0, co], ['to the', 'Right people', at(11, 'relevant'), au], ['with a', 'Clear path', at(11, 'and'), pa]]} />
      <Rise a={-4} box={[60, 440, 960, 300]} style={{borderRadius: 48, overflow: 'hidden'}}><div style={{display: 'flex', gap: 18, position: 'absolute', left: 20 - ((f * 1.6) % 288), top: 18}}>{Array.from({length: 6}, (_, i) => <div key={i} style={{width: 270, height: 196, borderRadius: 30, overflow: 'hidden', flexShrink: 0}}><AdArt kind={ks[(i + Math.floor((f * 1.6) / 288)) % 4]} wall={['#EED9C4', '#D9E4EC', '#DDEBDD', '#F0E2B8'][(i + Math.floor((f * 1.6) / 288)) % 4]} zoom={0.95} /></div>)}</div><div style={{position: 'absolute', left: 30, bottom: 16, display: 'flex', alignItems: 'center', gap: 16, ...txt(38, 900)}}><Nest size={52} />The collection<Tag s={26} bg="#EEF2F6" c={C.slate}>Sponsored</Tag></div></Rise>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}} fill="none" strokeLinecap="round"><path d="M250 740 V1000" stroke={C.blue} strokeWidth="14" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tw(f, au - 8, au + 4)} /><path d="M440 1010 H560" stroke={C.blue} strokeWidth="14" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tw(f, pa - 6, pa + 4)} /></svg>
      <Rise a={6} box={[60, 790, 400, 630]} from={[-240, 0]} style={{borderRadius: 48, padding: '30px 26px'}}><div style={{...txt(44, 900), textAlign: 'center'}}>New living room?</div>{(['home', 'gran', 'dad'] as Who[]).map((w, i) => <div key={w} style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 24, opacity: lin(f, au - 2 + i * 4, au + 4 + i * 4), scale: String(0.8 + 0.2 * snap(f, au - 2 + i * 4))}}><Face who={w} size={132} ring={C.cyan} /><span style={txt(37, 800)}>{['Just moved', 'New look', 'More light'][i]}</span></div>)}</Rise>
      {f >= pa - 4 ? <Phone a={pa - 4} box={[540, 790, 480, 630]} glow={C.cyan}><div style={{height: 176}}><AdArt kind="lamp" zoom={0.9} /></div><div style={{...txt(38, 900), padding: '16px 26px 12px'}}>Lamps for your room</div><div style={{padding: '0 26px', display: 'grid', gap: 12}}><span style={{...center, height: 74, borderRadius: 40, background: f >= br ? C.blue : '#E1E8EE', ...txt(36, 900, C.night)}}>Browse all</span><span style={{...center, height: 74, borderRadius: 40, background: f >= en ? C.cyan : '#E1E8EE', ...txt(36, 900, C.night), scale: String(1 - 0.08 * Math.sin(Math.PI * press))}}>{press > 0.6 ? 'Sent' : 'Ask a question'}</span></div><div style={{display: 'grid', gap: 4, padding: '14px 26px'}}>{ev.map(([t, a]) => <div key={t} style={{display: 'flex', alignItems: 'center', gap: 12, ...txt(34, 800, f >= a ? C.navy : '#93A3B0')}}>{f >= a ? <Tick size={34} on={snap(f, a)} /> : <span style={{width: 34, height: 34, borderRadius: 34, border: '3px solid #C5CFD8', boxSizing: 'border-box'}} />}{t}</div>)}</div></Phone> : null}
      {f >= br - 8 && f < en + 26 ? <Cursor x={hop(f, [[br - 8, 1040], [br - 2, 880], [en - 10, 900]], glide)} y={hop(f, [[br - 8, 1500], [br - 2, 1082], [en - 10, 1168]], glide)} press={press} /> : null}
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
      <Heads dark top={620} size={150} mark={2} items={[['stop advertising without', 'Direction', 0, at(12, 'direction')], ['reach the audience', 'That matters', at(12, 'reach'), at(12, 'that')], ['reach with', 'Purpose', at(12, 'reach', 1) - 3, at(12, 'purpose')]]} />
      <CommentBox word="REACH" from={at(12, 'comment')} typeAt={at(12, 'reach', 2)} />
    </AbsoluteFill>
  );
};
