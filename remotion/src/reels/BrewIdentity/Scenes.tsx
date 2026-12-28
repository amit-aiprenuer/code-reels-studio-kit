import React from 'react';
import {Full} from '../../kit/lift';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, card, center, fontFamily, lin, tw} from '../../kit/theme';
import {Odometer, Pill, glide, snap, speedBlur} from '../../kit/motion';
import {CommentBox, Heads, Note, abs, mix, wordTimer} from '../../kit/service';
import {B, Bag, Bean, CAP, Cup, LOB, Mark, MarkShape, Menu, Phone, Sign} from '../Branding/brew';
import {Logo} from '../Branding/Scenes';
import {Face} from '../PipeWorks/works';
import {Shop, World} from './wall';
import voice from './voice.json';

const at = wordTimer(voice);
const txt = (size: number, weight = 700, color: string = C.navy): React.CSSProperties => ({fontFamily, fontSize: size, fontWeight: weight, color, letterSpacing: '-0.02em', lineHeight: 1.2});
const Rise: React.FC<{a: number; box: [number, number, number, number]; from?: [number, number]; children?: React.ReactNode; style?: React.CSSProperties}> = ({a, box, from = [0, 220], children, style}) => {
  const f = useCurrentFrame();
  const p = glide(f, a);
  return <div style={{...card, ...abs(...box), boxSizing: 'border-box', opacity: lin(f, a, a + 7), translate: `${(1 - p) * from[0]}px ${(1 - p) * from[1]}px`, filter: speedBlur((x) => (from[0] + from[1]) * glide(x, a), f, 0.1, 10), ...style}}>{children}</div>;
};
const Tick: React.FC<{size: number; on?: number; bad?: boolean}> = ({size, on = 1, bad}) => <span style={{...center, display: 'inline-flex', width: size, height: size, borderRadius: size, background: bad ? C.red : C.cyan, scale: String(on), flexShrink: 0}}><svg width={size * 0.56} height={size * 0.56} viewBox="0 0 20 20" fill="none" stroke={bad ? '#fff' : C.night} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d={bad ? 'M4 4 L16 16 M16 4 L4 16' : 'M3 11 L8 16 L17 5'} /></svg></span>;
const bump = (f: number, a: number, by = 0.06) => 1 + by * Math.sin(Math.PI * lin(f, a, a + 14));
/** Wipe from a before drawing to an after drawing. */
const Wipe: React.FC<{p: number; before: React.ReactNode; after: React.ReactNode}> = ({p, before, after}) => <div style={{position: 'relative', display: 'grid'}}><div style={{gridArea: '1/1', clipPath: `inset(-20% -20% -20% ${p > 0 ? p * 100 : -20}%)`}}>{before}</div>{p > 0 ? <div style={{gridArea: '1/1', clipPath: `inset(-20% ${p < 1 ? (1 - p) * 100 : -20}% -20% -20%)`}}>{after}</div> : null}</div>;
const Swatches: React.FC<{s: number; a?: number; gap?: number}> = ({s, a = -99, gap = 14}) => { const f = useCurrentFrame(); return <div style={{display: 'flex', gap}}>{[B.plum, B.gold, B.rose, B.milk].map((c, i) => <span key={c} style={{width: s, height: s, borderRadius: s * 0.28, background: c, border: '4px solid rgba(58,29,63,.14)', boxSizing: 'border-box', scale: String(snap(f, a + i * 3))}} />)}</div>; };

/** 1. SCRIPT scene 1: two identical cups turn; one has a brand. */
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const [pr, re, br] = [at(0, 'product'), at(0, 'remember'), at(0, 'brand')];
  const on = tw(f, re - 6, br);
  return (
    <AbsoluteFill>
      <World i={0} />
      <Heads dark out top={118} size={155} mark={3} items={[['people may', 'Discover you', -40, -30], ['through a', 'Product', at(0, 'through'), pr], ['but they', 'Remember', re - 5, re], ['it through its', 'Brand', at(0, 'its'), br]]} />
      {[0, 1].map((i) => <div key={i} style={{...card, ...center, ...abs(60 + i * 495, 440, 465, 740), borderRadius: 60, background: i ? B.gold : '#C9D0D6', overflow: 'hidden', opacity: i ? 1 : 1 - 0.55 * on, scale: String(i ? 1 + 0.035 * on : 1 - 0.05 * on), boxShadow: i ? `0 0 ${90 * on}px rgba(244,166,58,.8)` : undefined}}><div style={{translate: `0 ${Math.sin(f / 13 + i) * 9}px`, rotate: `${Math.sin(f / 17 + i * 2) * 2.5}deg`}}><Cup h={590} branded={i === 1} spin={i ? mix(-50, 0, glide(f, -20)) + Math.sin(f / 16) * 16 : f * 2} /></div></div>)}
      <div style={{...card, ...center, ...abs(60, 1210, 960, 220), borderRadius: 60, background: on > 0.5 ? B.plum : '#fff', boxSizing: 'border-box', scale: String(bump(f, re))}}><span style={{...txt(68, 900, on > 0.5 ? B.milk : C.navy)}}>{on > 0.5 ? 'Different perception' : f >= pr ? 'Same product' : 'Two cups of coffee'}</span></div>
      <Note dark />
    </AbsoluteFill>
  );
};

/** 2. A quick memory test for the viewer. */
export const Memory: React.FC = () => {
  const f = useCurrentFrame();
  const [lo, sa, co, now, go, wh, pi] = [at(1, 'look'), at(1, 'same'), at(1, 'coffee'), at(1, 'now'), at(1, 'gone'), at(1, 'which'), at(1, 'picture')];
  const shut = tw(f, now, go + 3);
  const left = 1 - lin(f, co, now);
  return (
    <AbsoluteFill>
      <World i={1} />
      <Heads dark out top={118} size={155} mark={3} items={[['', 'Try this', 0, 2], ['look at', 'Two cups', lo, at(1, 'two')], ['now they are', 'Gone', now, go], ['which one can you', 'Picture?', wh, pi]]} />
      {[0, 1].map((i) => <div key={i} style={{...card, ...center, ...abs(60 + i * 495, 440, 465, 740), borderRadius: 60, background: i ? B.gold : '#C9D0D6', overflow: 'hidden', scale: String(i ? bump(f, pi, 0.05) : 1)}}><Cup h={570} branded={i === 1} spin={Math.sin(f / 18 + i) * 10} />
        {shut > 0 ? <div style={{...center, position: 'absolute', inset: 0, translate: `0 ${(shut - 1) * 100}%`, background: 'repeating-linear-gradient(#2A2036 0 58px, #392C49 58px 66px)'}}>{i === 1 && f >= pi - 4 ? <div style={{opacity: 0.35 + 0.65 * lin(f, pi - 4, pi + 10), filter: `drop-shadow(0 0 ${24 + 10 * Math.sin(f / 5)}px ${B.gold})`}}><Mark h={330} fg={B.gold} bg="#2A2036" /></div> : <span style={{...txt(260, 900, '#8E7FA3'), opacity: i === 0 && f >= pi ? 0.35 : 1, scale: String(1 + 0.05 * Math.sin(f / 6))}}>?</span>}</div> : null}</div>)}
      <div style={{...card, ...abs(60, 1210, 960, 220), borderRadius: 60, boxSizing: 'border-box', padding: '34px 56px', textAlign: 'center', background: f >= pi ? B.plum : '#fff'}}><div style={txt(60, 900, f >= pi ? B.milk : C.navy)}>{f >= pi ? 'One stayed with you' : f >= go ? 'Quick, which one?' : f >= sa ? 'Same coffee inside' : 'A quick memory test'}</div><div style={{height: 30, borderRadius: 30, background: 'rgba(120,110,140,.25)', marginTop: 28, overflow: 'hidden'}}><div style={{height: '100%', width: `${f >= now ? 100 * lin(f, go, pi) : 100 * left}%`, background: B.rose, borderRadius: 30}} /></div></div>
      <Note dark />
    </AbsoluteFill>
  );
};

/** 3. SCRIPT scene 2: a great shop lost among shops that look the same. */
export const Crowd: React.FC = () => {
  const f = useCurrentFrame();
  const [id, cs, cm, gr, st, sd, rm] = [at(2, 'identity'), at(2, 'consistent'), at(2, 'communication'), at(2, 'great'), at(2, 'struggle'), at(2, 'stand'), at(2, 'remembered')];
  const g = snap(f, gr) * (1 - tw(f, sd - 4, sd + 14));
  const says = ['Fresh coffee!', 'Coffee here', 'Best coffee'];
  return (
    <AbsoluteFill>
      <World i={2} />
      <Heads dark out top={118} size={155} mark={4} items={[['without a clear', 'Identity', 0, id], ['or consistent', 'Message', cs, cm], ['even', 'Great shops', gr - 4, gr], ['struggle to', 'Stand out', st, sd], ['and be', 'Remembered', at(2, 'be'), rm]]} />
      {Array.from({length: 8}, (_, i) => { const x = 60 + (i % 2) * 490, y = 440 + Math.floor(i / 2) * 250, star = i === 3, a = -8 + i * 2; const talk = !star && f >= cm - 8 + i * 2 && f < gr; return <div key={i} style={{...card, position: 'absolute', left: x, top: y, width: 470, height: 235, borderRadius: 34, overflow: 'hidden', boxSizing: 'border-box', opacity: lin(f, a, a + 6) * (star ? 1 : 1 - 0.45 * g), scale: String((0.9 + 0.1 * snap(f, a)) * (star ? 1 + 0.08 * g : 1)), zIndex: star ? 3 : 1, border: `8px solid ${star && g > 0.3 ? B.gold : 'transparent'}`, filter: `grayscale(${star ? 1 - g : 1})`}}><div style={{position: 'absolute', left: -14, top: -20}}><Shop w={482} /></div>
        {star && g > 0.05 ? <div style={{position: 'absolute', left: 20, bottom: 14, scale: String(g), transformOrigin: '0 100%', background: B.gold, borderRadius: 40, padding: '8px 26px', ...txt(42, 900, B.plum)}}>Great coffee</div> : null}
        {talk ? <div style={{position: 'absolute', right: 14, bottom: 14, scale: String(snap(f, cm - 8 + i * 2)), background: '#fff', borderRadius: 30, padding: '8px 22px', ...txt(36, 850)}}>{says[i % 3]}</div> : null}</div>; })}
      {f >= rm - 6 ? <div style={{...card, ...center, ...abs(130, 800, 820, 260), borderRadius: 70, zIndex: 6, border: `9px solid ${C.red}`, boxSizing: 'border-box', scale: String(snap(f, rm - 6))}}><span style={txt(74, 900)}>Which one was it?</span></div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 4. Sign, menu and social page all disagree and drift apart. */
export const Mismatch: React.FC = () => {
  const f = useCurrentFrame();
  const [si, sh, me, an, so, pa, ag] = [at(3, 'sign'), at(3, 'shop'), at(3, 'menu'), at(3, 'another'), at(3, 'social'), at(3, 'page'), at(3, 'again')];
  const d = lin(f, si, ag + 20);
  const T: [string, number, number, [number, number, number, number], number, string, React.ReactNode][] = [
    ['Sign', si, sh, [60, 440, 960, 290], -3, '#DDE3E8', <div key="s" style={{scale: '1.15'}}><Sign after={false} /></div>],
    ['Menu', me, an, [60, 760, 465, 670], 4, '#E7EDC9', <Menu key="m" after={false} w={330} />],
    ['Social page', so, pa, [555, 760, 465, 670], -4, '#D8DCF0', <Phone key="p" after={false} w={300} />],
  ];
  return (
    <AbsoluteFill>
      <World i={3} />
      <Heads dark out top={118} size={155} mark={2} items={[['the sign looks like', 'One shop', 0, sh], ['the menu looks like', 'Another', me - 4, an], ['the social page?', 'Different again', so - 3, at(3, 'another', 1)]]} />
      {T.map(([t, a, b, box, r, bg, node], i) => <Rise key={t} a={-6 + i * 4} box={box} style={{...card, ...center, borderRadius: 54, background: bg, rotate: `${r * d + (f >= a ? Math.sin((f - a) * 1.2) * 4 * Math.exp(-(f - a) / 8) : 0)}deg`, border: `9px solid ${f >= b ? C.red : '#fff'}`, opacity: lin(f, -6 + i * 4, i * 4)}}>{node}<div style={{position: 'absolute', left: 20, top: 18, background: '#fff', borderRadius: 30, padding: '6px 22px', ...txt(38, 900)}}>{t}</div>{f >= b ? <span style={{position: 'absolute', right: 18, top: 16}}><Tick size={78} bad on={snap(f, b)} /></span> : null}</Rise>)}
      {f >= ag - 8 ? <div style={{...center, position: 'absolute', left: 0, width: 1080, top: 1330, zIndex: 6}}><Pill at={ag - 8} tone="bad" size={62}>Inconsistent identity</Pill></div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

const Art: React.FC<{k: number; s: number}> = ({k, s}) => <svg width={s} height={s} viewBox="0 0 100 100" fill="none" stroke={B.plum} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">{k === 0 ? <><circle cx="50" cy="50" r="38" /><path d="M34 42 V44 M66 42 V44 M32 58 Q50 78 68 58" /></> : k === 1 ? <path d="M50 86 C-8 46 22 6 50 32 C78 6 108 46 50 86 Z" /> : <><path d="M20 38 H72 V62 C72 90 20 90 20 62 Z M72 46 H82 C94 46 94 66 72 66" /><path d="M36 24 C30 16 42 14 36 6 M56 24 C50 16 62 14 56 6" /></>}</svg>;
/** 5. SCRIPT scene 3: the logo is only the start. */
export const More: React.FC = () => {
  const f = useCurrentFrame();
  const [mo, lo, pe, va, ex, pp, rc, bu] = [at(4, 'more'), at(4, 'logo'), at(4, 'personality'), at(4, 'values'), at(4, 'experience'), at(4, 'people'), at(4, 'recognise'), at(4, 'business')];
  const S: [string, string, number, string][] = [['Personality', 'warm, calm', pe, '#FBD9A0'], ['Values', 'fair, local', va, '#F5BFA8'], ['Experience', 'time to sit', ex, '#E6D4E8']];
  return (
    <AbsoluteFill>
      <World i={4} />
      <Heads out top={118} size={150} mark={4} items={[['branding is more than', 'A logo', 0, lo], ['it is your', 'Personality', pe - 6, pe], ['your', 'Values', va - 3, va], ['and the', 'Experience', at(4, 'and'), ex], ['that helps people', 'Recognise you', pp - 4, rc]]} />
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>{S.map(([t, , a], i) => <path key={t} d={`M540 760 C540 860 ${212 + i * 328} 820 ${212 + i * 328} 920`} stroke={B.gold} strokeWidth="16" fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tw(f, a - 6, a + 6)} opacity={f > a - 6 ? 1 : 0} />)}</svg>
      <div style={{...center, position: 'absolute', left: 340, top: 440, width: 400, height: 400, borderRadius: 400, background: B.plum, border: '14px solid #fff', boxSizing: 'border-box', boxShadow: '0 26px 60px rgba(58,29,63,.35)', scale: String(snap(f, -2) * bump(f, lo, 0.1) * bump(f, rc, 0.08))}}><Mark h={230} fg={B.gold} bg={B.plum} /></div>
      {f < pe ? <div style={{position: 'absolute', left: 0, width: 1080, top: 970, ...center, opacity: lin(f, mo, mo + 6) * (1 - lin(f, pe - 8, pe - 2)), scale: String(snap(f, mo))}}><div style={{...card, borderRadius: 60, padding: '38px 60px', ...txt(64, 900)}}>The logo is only the start</div></div> : null}
      {S.map(([t, d, a, c], i) => f >= a - 3 ? <Rise key={t} a={a - 3} box={[52 + i * 328, 910, 320, 320]} from={[0, 160]} style={{...card, ...center, flexDirection: 'column', gap: 10, borderRadius: 54, background: c, border: '7px solid #fff'}}><Art k={i} s={118} /><div style={txt(48, 900, B.plum)}>{t}</div><div style={txt(38, 700, '#5A3F5E')}>{d}</div></Rise> : null)}
      {f >= pp - 4 ? <div style={{...card, ...abs(60, 1260, 960, 170), borderRadius: 60, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 28, padding: '0 36px', scale: String(snap(f, pp - 4)), border: `7px solid ${f >= bu ? C.cyan : '#fff'}`}}><Face who="sol" size={128} ring={B.gold} mood={1.4} /><span style={{...txt(52, 900), flex: 1}}>That is Brew &amp; Bean!</span>{f >= bu ? <Tick size={80} on={snap(f, bu)} /> : null}</div> : null}
      <Note />
    </AbsoluteFill>
  );
};

/** 6. Four pieces join; one small piece is enough to know the brand. */
export const Pieces: React.FC = () => {
  const f = useCurrentFrame();
  const [lo, co, le, wo, to, se, pi, kn, yo] = [at(5, 'logo'), at(5, 'colours'), at(5, 'letters'), at(5, 'words'), at(5, 'together'), at(5, 'see'), at(5, 'piece'), at(5, 'know'), at(5, 'you', 1)];
  const j = tw(f, to - 10, to + 4), z = tw(f, se - 4, pi);
  const gap = 34 * (1 - j);
  const T: [string, number, string, React.ReactNode][] = [
    ['Logo', lo, B.plum, <Mark key="l" h={250} fg={B.gold} bg={B.plum} />], ['Colours', co, '#fff', <div key="c" style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16}}>{[B.plum, B.gold, B.rose, B.milk].map((c, i) => <span key={c} style={{width: 124, height: 124, borderRadius: 34, background: c, boxSizing: 'border-box', border: '4px solid rgba(58,29,63,.12)', scale: String(snap(f, co + i * 2))}} />)}</div>],
    ['Letters', le, B.gold, <span key="t" style={{fontFamily: CAP, fontSize: 250, color: B.plum, lineHeight: 1}}>Aa</span>], ['Words', wo, B.rose, <span key="w" style={{fontFamily: CAP, fontSize: 88, color: B.milk, lineHeight: 1.1, textAlign: 'center'}}>Take it<br />slow</span>],
  ];
  return (
    <AbsoluteFill>
      <World i={5} />
      <Heads out top={118} size={150} mark={2} items={[['your logo, colours, letters and words', 'Work together', 0, at(5, 'work')], ['people see', 'One small piece', se - 6, at(5, 'small')], ['and know', "It's you", kn, at(5, "it's")]]} />
      <div style={{...abs(60, 440, 960, 990), borderRadius: 60, background: B.milk, opacity: j}} />
      {T.map(([t, a, c, node], i) => { const x = i % 2, y = i > 1 ? 1 : 0, on = f >= a - 3; return <div key={t} style={{...center, position: 'absolute', left: 60 + x * 480 - (x ? -gap / 2 : gap / 2) + 0, top: 440 + y * 495 + (y ? gap / 2 : -gap / 2) + gap / 2, width: 480 - gap / 2, height: 495 - gap, borderRadius: j > 0.95 ? `${!x && !y ? 60 : 0}px ${x && !y ? 60 : 0}px ${x && y ? 60 : 0}px ${!x && y ? 60 : 0}px` : 54, background: on ? c : '#EFE6DA', opacity: lin(f, -6 + i * 3, 1 + i * 3) * (1 - 0.6 * z), scale: String(on ? bump(f, a - 3, 0.05) : 1)}}>{on ? <div style={{...center, scale: String(snap(f, a - 3)), marginTop: 30}}>{node}</div> : null}<div style={{position: 'absolute', left: 26, top: 22, ...txt(42, 900, i === 0 && on ? B.milk : B.plum), opacity: on ? 1 : 0.45}}>{t}</div></div>; })}
      {z > 0 ? <><div style={{position: 'absolute', left: 540 - 270, top: 860 - 270, width: 540, height: 540, borderRadius: 540, overflow: 'hidden', border: `18px solid ${f >= yo ? C.cyan : '#fff'}`, boxSizing: 'border-box', background: B.milk, scale: String(0.4 + 0.6 * z), opacity: z, boxShadow: '0 40px 90px rgba(58,29,63,.45)', zIndex: 5}}><div style={{position: 'absolute', left: -240, top: -840}}><Cup h={1500} branded spin={mix(40, 34, lin(f, se, yo + 20))} /></div></div>
        {f >= kn - 2 ? <div style={{...card, position: 'absolute', left: 130, top: 1200, width: 820, height: 190, borderRadius: 70, zIndex: 6, display: 'flex', alignItems: 'center', gap: 26, padding: '0 34px', boxSizing: 'border-box', scale: String(snap(f, kn - 2))}}><Face who="mia" size={140} ring={B.gold} mood={1.5} /><span style={{...txt(56, 900), flex: 1}}>Brew &amp; Bean!</span>{f >= yo ? <Tick size={86} on={snap(f, yo)} /> : null}</div> : null}</> : null}
      <Note />
    </AbsoluteFill>
  );
};

/** 7. The one outside fact: AI answers can make two companies sound the same. */
export const Alike: React.FC = () => {
  const f = useCurrentFrame();
  const [ma, sv, n4, tr, ch, tw2, ai, so, sm] = [at(6, 'matters'), at(6, 'survey'), at(6, '45%'), at(6, 'trouble'), at(6, 'choosing'), at(6, 'two'), at(6, 'ai'), at(6, 'sound'), at(6, 'similar')];
  const same = f >= so;
  const line = (t: string, i: number) => { const a = ai + i * 8; return <div key={t} style={{...txt(42, 800, same ? '#7A2A20' : C.navy), background: same ? '#FFE1DB' : '#F1F4F7', borderRadius: 24, padding: '14px 22px', opacity: lin(f, a, a + 6), translate: `0 ${(1 - glide(f, a)) * 30}px`}}>{t}</div>; };
  return (
    <AbsoluteFill>
      <World i={6} />
      <Heads out top={118} size={155} mark={3} items={[['today, this', 'Matters more', 0, ma], ['in a survey', '45% of US adults', sv - 14, n4], ['had trouble', 'Choosing', tr, ch], ['because companies', 'Sound too similar', at(6, 'made'), so]]} />
      <Rise a={-4} box={[60, 440, 960, 350]} style={{borderRadius: 60, background: B.plum, border: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36, padding: '0 44px'}}>{f >= n4 - 4 ? <><Odometer to={45} at={n4 - 2} frames={20} suffix="%" style={{fontSize: 210, color: B.gold}} /><div style={{...txt(46, 850, B.milk), width: 400}}>{f >= tr - 3 ? 'had trouble choosing between two companies' : 'of US adults in the survey'}</div></> : <div style={{...txt(66, 900, B.milk), textAlign: 'center', scale: String(bump(f, ma))}}>Do you sound like everyone else?</div>}</Rise>
      {['Company A', 'Company B'].map((t, i) => <Rise key={t} a={2 + i * 5} box={[60 + i * 495, 820, 465, 540]} style={{borderRadius: 50, border: `8px solid ${f >= sm ? C.red : '#fff'}`, padding: 26, display: 'flex', flexDirection: 'column', gap: 16, scale: String(f >= tw2 ? bump(f, tw2 + i * 4, 0.04) : 1)}}><div style={{display: 'flex', alignItems: 'center', gap: 18, ...txt(48, 900)}}><span style={{...center, width: 78, height: 78, borderRadius: 78, background: '#C9D0D6', color: '#fff', fontSize: 46}}>{'AB'[i]}</span>{t}</div>{f >= ai ? ['Great service', 'Quality products', 'Friendly team'].map(line) : <div style={{display: 'grid', gap: 18, marginTop: 10}}>{[380, 300, 350].map((w) => <div key={w} style={{height: 54, width: w, borderRadius: 20, background: '#EDF0F3'}} />)}</div>}</Rise>)}
      {f >= so ? <div style={{...center, position: 'absolute', left: 0, width: 1080, top: 1240, zIndex: 5}}><Pill at={so} tone="bad" size={58}>Same words</Pill></div> : null}
      <div style={{...center, position: 'absolute', left: 0, width: 1080, top: 1376, opacity: lin(f, sv, sv + 8)}}><span style={{background: '#FFFAF1', borderRadius: 30, padding: '8px 28px', ...txt(34, 750, '#4A3550')}}>Source: Skyword survey of 1,000 US adults</span></div>
      <Note top={1452} />
    </AbsoluteFill>
  );
};

/** 8. SCRIPT scene 4: the five parts of the service, each drawn as it is named. */
export const Five: React.FC = () => {
  const f = useCurrentFrame();
  const gr = f / 30;
  const S: [string, string, number, string, React.ReactNode][] = [
    ['Positioning', 'who you are for', at(7, 'strategic'), '#FBD9A0', <svg key="a" width="120" height="120" viewBox="0 0 100 100" fill="none" stroke={B.plum} strokeWidth="7"><circle cx="50" cy="50" r="40" /><circle cx="50" cy="50" r="22" /><circle cx="50" cy="50" r="5" fill={B.plum} /></svg>],
    ['Creative direction', 'the look and the mood', at(7, 'creative'), '#F5BFA8', <div key="b" style={{display: 'grid', gridTemplateColumns: '56px 56px', gap: 8}}>{[B.plum, B.gold, B.milk, B.rose].map((c, i) => <span key={c} style={{height: 56, borderRadius: i % 3 ? 14 : 30, background: c}} />)}</div>],
    ['Logo design', 'simple, yours, easy to spot', at(7, 'logo'), '#E6D4E8', <svg key="c" width="112" height="134" viewBox="0 0 96 120"><MarkShape fg={B.plum} bg="#E6D4E8" /><path d="M8 0 V120 M0 60 H96 M88 0 V120" stroke={B.rose} strokeWidth="2.5" strokeDasharray="6 5" strokeDashoffset={-gr * 20} /></svg>],
    ['Refined visuals', 'packaging, print, social', at(7, 'refined'), '#FFF9EE', <Cup key="d" h={158} branded spin={Math.sin(f / 14) * 24} />],
    ['Brand guidelines', 'rules your team can follow', at(7, 'comprehensive'), '#D7E9DD', <svg key="e" width="116" height="116" viewBox="0 0 100 100" fill="none" stroke={B.plum} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round"><path d="M50 24 C38 12 22 12 10 16 V82 C22 78 38 78 50 88 C62 78 78 78 90 82 V16 C78 12 62 12 50 24 Z M50 24 V88" /></svg>],
  ];
  const first = S[0][2];
  return (
    <AbsoluteFill>
      <World i={7} />
      <Heads out top={118} size={160} items={[['at AI Growth Pilot', 'We help', at(7, 'at'), at(7, 'help')], ['we help', 'Shape your brand', at(7, 'shape'), at(7, 'brand')]]} />
      <div style={{...center, ...abs(150, 580, 780, 610), borderRadius: 70, background: C.night, boxShadow: '0 40px 90px rgba(35,20,6,.35)', opacity: lin(f, 0, 7) * (1 - lin(f, first - 9, first - 3)), scale: String(1 - 0.2 * glide(f, first - 9)), zIndex: 4}}><Logo w={640} /></div>
      {S.map(([t, d, a, c, art], i) => f >= a - 3 ? <Rise key={t} a={a - 3} box={[60, 440 + i * 200, 960, 186]} from={[i % 2 ? -460 : 460, 0]} style={{borderRadius: 50, display: 'flex', alignItems: 'center', gap: 34, padding: '0 40px 0 14px', border: 0}}><span style={{...center, width: 200, height: 158, borderRadius: 40, background: c, flexShrink: 0, overflow: 'hidden'}}>{art}</span><div style={{flex: 1}}><div style={{...txt(56, 900, B.plum), whiteSpace: 'nowrap'}}>{t}</div><div style={{...txt(40, 700, '#5A3F5E'), whiteSpace: 'nowrap'}}>{d}</div></div><Tick size={62} on={snap(f, a + 6)} /></Rise> : null)}
    </AbsoluteFill>
  );
};

/** 9. The positioning question decides the look. */
export const Who: React.FC = () => {
  const f = useCurrentFrame();
  const [wh, qu, sl, mo, an, co, le, wo] = [at(8, 'who'), at(8, 'quick'), at(8, 'slow'), at(8, 'morning'), at(8, 'answer'), at(8, 'colours'), at(8, 'letters'), at(8, 'words')];
  const pick = tw(f, mo + 6, an);
  const R: [string, number, React.ReactNode][] = [['Warm colours', co, <Swatches key="a" s={58} a={co} gap={8} />], ['Round letters', le, <span key="b" style={{fontFamily: CAP, fontSize: 92, lineHeight: 1, color: B.plum}}>Aa</span>], ['Calm words', wo, <span key="c" style={{fontFamily: CAP, fontSize: 42, lineHeight: 1, color: B.rose, whiteSpace: 'nowrap'}}>Take it slow</span>]];
  return (
    <AbsoluteFill>
      <World i={8} />
      <Heads out top={118} size={155} mark={3} items={[['first', 'Who is it for?', 0, wh], ['a', 'Quick coffee?', qu - 3, qu], ['or a', 'Slow morning?', sl - 4, sl], ['that answer', 'Shapes it all', an, at(8, 'shapes')]]} />
      <Rise a={-4} box={[60, 440, 465, 610]} from={[-240, 0]} style={{...card, ...center, flexDirection: 'column', gap: 26, borderRadius: 60, background: '#DCE6EE', filter: `grayscale(${pick}) brightness(${1 + 0.08 * pick})`, scale: String(bump(f, qu) * (1 - 0.06 * pick))}}><svg width="270" height="270" viewBox="0 0 100 100" fill="none" stroke="#3B5870" strokeWidth="7" strokeLinecap="round"><circle cx="50" cy="54" r="38" fill="#fff" /><path d="M50 54 V30 M42 6 H58" /><g transform={`rotate(${f * 14} 50 54)`}><path d="M50 54 L72 54" stroke={B.rose} /></g></svg><div style={txt(54, 900)}>Quick coffee</div><div style={txt(42, 700, '#41566A')}>in and out</div></Rise>
      <Rise a={2} box={[555, 440, 465, 610]} from={[240, 0]} style={{...card, ...center, flexDirection: 'column', gap: 26, borderRadius: 60, background: '#FBD9A0', border: `10px solid ${pick > 0.5 ? C.cyan : '#fff'}`, scale: String(bump(f, sl) * (1 + 0.02 * pick))}}><svg width="270" height="270" viewBox="0 0 100 100"><circle cx="50" cy={62 - 14 * lin(f, 0, an)} r="24" fill={B.gold} /><g stroke={B.gold} strokeWidth="6" strokeLinecap="round">{Array.from({length: 9}, (_, i) => { const r = Math.PI + (i * Math.PI) / 8, y = 62 - 14 * lin(f, 0, an); return <path key={i} d={`M${50 + Math.cos(r) * 33} ${y + Math.sin(r) * 33} L${50 + Math.cos(r) * 42} ${y + Math.sin(r) * 42}`} />; })}</g><rect y="66" width="100" height="34" fill="#FBD9A0" /><rect x="6" y="64" width="88" height="7" rx="3.5" fill={B.plum} /><path d="M34 40 H62 V54 C62 68 34 68 34 54 Z" fill={B.plum} /><path d="M62 45 C74 44 74 58 61 57" stroke={B.plum} strokeWidth="4" fill="none" /></svg><div style={txt(54, 900, B.plum)}>Slow morning</div><div style={txt(42, 700, '#5A3F5E')}>sit down and stay</div>{pick > 0.5 ? <span style={{position: 'absolute', right: 20, top: 20}}><Tick size={84} on={snap(f, an - 4)} /></span> : null}</Rise>
      {R.map(([t, a, n], i) => { const on = f >= a - 3; return <Rise key={t} a={6 + i * 3} box={[60 + i * 325, 1080, 310, 350]} style={{...card, ...center, flexDirection: 'column', gap: 26, borderRadius: 50, background: on ? '#fff' : '#F3E9DC', border: `7px solid ${on ? B.gold : '#F3E9DC'}`}}><div style={{...center, height: 150, scale: String(on ? snap(f, a - 3) : 0)}}>{n}</div><div style={{...txt(42, 900, on ? B.plum : '#95859A')}}>{t}</div></Rise>; })}
      <Note />
    </AbsoluteFill>
  );
};

/** 10. Guideline pages: what to do, what not to do. */
export const Rules: React.FC = () => {
  const f = useCurrentFrame();
  const [gu, co, ye, st, no, ev, te, ri] = [at(9, 'guidelines'), at(9, 'colour'), at(9, 'yes'), at(9, 'stretched'), at(9, 'no'), at(9, 'everyone'), at(9, 'team'), at(9, 'right')];
  const pull = tw(f, st - 2, no - 2);
  return (
    <AbsoluteFill>
      <World i={9} />
      <Heads out top={118} size={155} mark={3} items={[['then the', 'Guidelines', 0, gu], ['this colour?', 'Yes', co - 6, ye], ['this stretched logo?', 'No', st - 5, no], ['so your team', 'Gets it right', ev, ri]]} />
      <Rise a={-4} box={[60, 440, 960, 700]} style={{borderRadius: 60, overflow: 'hidden', border: 0}}><div style={{height: 116, background: B.plum, display: 'flex', alignItems: 'center', gap: 22, padding: '0 36px', ...txt(48, 900, B.milk)}}><Mark h={72} fg={B.gold} bg={B.plum} />Brand guidelines</div>
        <div style={{position: 'absolute', left: 28, top: 144, width: 438, height: 528, borderRadius: 44, background: '#FFF4E0', border: `8px solid ${f >= ye ? C.cyan : '#fff'}`, boxSizing: 'border-box', ...center, flexDirection: 'column', gap: 34, scale: String(bump(f, co, 0.04))}}><div style={{width: 250, height: 250, borderRadius: 60, background: B.gold, ...center, scale: String(bump(f, ye, 0.1))}}><Mark h={150} /></div><Swatches s={70} a={gu} />{f >= ye ? <span style={{position: 'absolute', right: 18, top: 18}}><Tick size={92} on={snap(f, ye)} /></span> : null}</div>
        <div style={{position: 'absolute', right: 28, top: 144, width: 438, height: 528, borderRadius: 44, background: '#F1F4F7', border: `8px solid ${f >= no ? C.red : '#fff'}`, boxSizing: 'border-box', ...center, flexDirection: 'column', gap: 40}}><div style={{...center, height: 260, transform: `scale(${1 + 1 * pull}, ${1 - 0.42 * pull})`, opacity: f >= no ? 0.5 : 1}}><Mark h={230} bg="#F1F4F7" /></div><div style={txt(46, 900)}>{pull > 0.5 ? 'Never stretch it' : 'The logo'}</div>{f >= no ? <span style={{position: 'absolute', right: 18, top: 18}}><Tick size={92} bad on={snap(f, no)} /></span> : null}</div></Rise>
      <Rise a={4} box={[60, 1170, 960, 260]} style={{borderRadius: 60, display: 'flex', alignItems: 'center', gap: 26, padding: '0 36px', border: `8px solid ${f >= ri ? C.cyan : '#fff'}`}}>{(['mia', 'sol'] as const).map((w, i) => <div key={w} style={{scale: String(f >= te ? bump(f, te + i * 4, 0.12) : 1)}}><Face who={w} size={170} ring={B.gold} mood={f >= ev ? 1.4 : 0.6} /></div>)}<div style={{flex: 1, ...txt(52, 900)}}>{f >= ev ? 'Everyone gets it right' : 'Easy to follow'}</div>{f >= ri ? <Tick size={92} on={snap(f, ri)} /> : null}</Rise>
      <Note />
    </AbsoluteFill>
  );
};

/** 11. SCRIPT scene 5: the same shop, cup, menu and page, before and after. */
export const Makeover: React.FC = () => {
  const f = useCurrentFrame();
  const [br, gr, mi, pi, lo, co, pk, po, st, on, pr] = [at(10, 'brew'), at(10, 'great'), at(10, 'mismatched'), at(10, 'picture'), at(10, 'logo'), at(10, 'cohesive'), at(10, 'packaging'), at(10, 'polished'), at(10, 'storefront'), at(10, 'online'), at(10, 'presence')];
  const w = (a: number, b: number) => tw(f, a, b);
  const pLogo = w(lo - 8, lo + 8), pPack = w(co + 2, pk + 8), pShop = w(po, st + 8), pOn = w(on - 6, pr);
  const box = (x: number, y: number, ww: number, h: number, p: number, bad: string, good: string, t: string, node: React.ReactNode) => <div style={{...card, ...center, ...abs(x, y, ww, h), borderRadius: 46, boxSizing: 'border-box', overflow: 'hidden', background: p > 0.5 ? good : bad, border: `8px solid ${p >= 1 ? C.cyan : '#fff'}`, scale: String(1 + 0.05 * Math.sin(Math.PI * p)), rotate: `${p < 0.5 && f >= mi ? Math.sin((f - mi) * 0.9 + x) * 3 * Math.exp(-(f - mi) / 14) : 0}deg`}}>{node}<div style={{position: 'absolute', left: 14, bottom: 12, background: '#fff', borderRadius: 30, padding: '5px 20px', ...txt(34, 900)}}>{t}</div>{p >= 1 ? <span style={{position: 'absolute', right: 12, top: 12}}><Tick size={64} /></span> : null}</div>;
  return (
    <AbsoluteFill>
      <World i={10} />
      <Heads out top={118} size={150} mark={6} items={[['imagine', 'Brew & Bean', 0, br], ['great coffee, but', 'Mismatched', gr, mi], ['now picture', 'A new logo', pi, lo], ['matching', 'Packaging', co, pk], ['a polished', 'Storefront', po, st], ['and one clear', 'Online presence', at(10, 'and'), on]]} />
      <div style={{opacity: lin(f, -4, 4), translate: `0 ${(1 - glide(f, -4)) * 160}px`}}>
        <div style={{...card, ...abs(60, 440, 960, 540), borderRadius: 54, overflow: 'hidden', border: `8px solid ${pShop >= 1 ? C.cyan : '#fff'}`, boxSizing: 'border-box'}}><div style={{position: 'absolute', left: 0, top: -14}}><Shop w={944} p={pShop} /></div>{pShop >= 1 ? <span style={{position: 'absolute', right: 16, top: 16}}><Tick size={80} /></span> : null}</div>
        {box(60, 1005, 306, 425, pLogo, '#D5DADF', B.gold, 'Logo', <Wipe p={pLogo} before={<div style={{...center, width: 240, height: 250}}><span style={{fontFamily: LOB, fontSize: 84, color: '#B3261E', rotate: '-8deg', textAlign: 'center', lineHeight: 1}}>Coffee Shop</span></div>} after={<div style={{...center, width: 240, height: 250}}><Mark h={230} bg={B.gold} /></div>} />)}
        {box(387, 1005, 306, 425, pPack, '#DDE3E8', B.rose, 'Packaging', <div style={{marginTop: -50}}><Wipe p={pPack} before={<Bag after={false} w={210} />} after={<Bag after w={210} />} /></div>)}
        {box(714, 1005, 306, 425, pOn, '#D8DCF0', '#E6D4E8', 'Online', <div style={{marginTop: -46}}><Wipe p={pOn} before={<Phone after={false} w={178} />} after={<Phone after w={178} />} /></div>)}
      </div>
      <div style={{position: 'absolute', right: 34, top: 410, rotate: '5deg', zIndex: 5}}>{f < pi ? <Pill at={mi} tone="bad" size={54}>Before</Pill> : f >= pr ? <Pill at={pr} tone="good" size={54}>After</Pill> : null}</div>
      <Note />
    </AbsoluteFill>
  );
};

/** 12. SCRIPT scene 5, end: hold the finished identity board. */
export const Board: React.FC = () => {
  const f = useCurrentFrame();
  const [co, cl, id] = [at(11, 'coffee'), at(11, 'clearer'), at(11, 'identity')];
  return (
    <AbsoluteFill>
      <World i={11} />
      <Heads out top={118} size={155} mark={1} items={[['the same', 'Coffee', 0, co], ['with a clearer', 'Identity', cl - 3, id]]} />
      <Rise a={-6} box={[60, 440, 960, 990]} from={[0, 120]} style={{borderRadius: 60, background: B.milk, overflow: 'hidden', border: `10px solid ${f >= id ? C.cyan : '#fff'}`}}>
        <div style={{...center, position: 'absolute', left: 0, top: 0, width: 470, height: 480, background: B.plum}}><div style={{scale: String(bump(f, id, 0.12))}}><Mark h={300} fg={B.gold} bg={B.plum} /></div></div>
        <div style={{...center, position: 'absolute', left: 470, top: 0, width: 470, height: 480, background: B.gold, overflow: 'hidden'}}><Cup h={420} branded spin={mix(-60, 6, glide(f, 0)) + Math.sin(f / 16) * 8} /></div>
        <div style={{...center, position: 'absolute', left: 0, top: 480, width: 600, height: 490, flexDirection: 'column', gap: 34}}><span style={{fontFamily: CAP, fontSize: 80, color: B.plum, lineHeight: 1}}>Brew &amp; Bean</span><Swatches s={104} a={2} /><span style={{fontFamily: CAP, fontSize: 52, color: B.rose, lineHeight: 1}}>Take it slow</span></div>
        <div style={{...center, position: 'absolute', left: 600, top: 480, width: 340, height: 490, background: B.rose, overflow: 'hidden'}}><div style={{rotate: `${mix(14, 4, glide(f, 0))}deg`}}><Menu after w={236} /></div></div>
        <div style={{position: 'absolute', left: 430, top: 436, rotate: `${f * 3}deg`}}><Bean s={88} fg={B.rose} bg={B.milk} /></div>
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
      <Heads dark top={620} size={150} mark={2} items={[["don't just build", 'A business', 0, at(12, 'business')], ['build a brand', 'People remember', at(12, 'build', 1), at(12, 'people')], ['build a', 'Memorable brand', at(12, 'comment') - 14, at(12, 'comment') - 6]]} />
      <CommentBox word="BRAND" from={at(12, 'comment')} typeAt={at(12, 'brand', 1)} />
    </AbsoluteFill>
  );
};
