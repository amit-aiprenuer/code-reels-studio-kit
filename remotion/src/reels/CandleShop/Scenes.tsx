import React from 'react';
import {Full} from '../../kit/lift';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, Cursor, card, center, fontFamily, lin, tw} from '../../kit/theme';
import {Odometer, Pill, glide, hop, serif, snap, speedBlur} from '../../kit/motion';
import {CommentBox, Heads, Note, abs, mix, wordTimer} from '../../kit/service';
import {Logo} from '../Branding/Scenes';
import {AMBER, Candle, COCOA, CREAM, Face, Hearth, Item, Parcel, Photo, PINE, Scent, Who, World} from './shop';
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
  search: 'M42 14 A28 28 0 1 1 41.9 14 M62 62 L88 88', shop: 'M12 40 L20 12 H80 L88 40 M12 40 C12 56 36 56 36 40 C36 56 64 56 64 40 C64 56 88 56 88 40 M18 54 V88 H82 V54', book: 'M50 24 C38 12 20 12 10 16 V82 C22 78 38 78 50 88 C62 78 78 78 90 82 V16 C80 12 62 12 50 24 Z M50 24 V88', heart: 'M50 86 C8 58 6 28 28 16 C40 10 48 22 50 30 C52 22 60 10 72 16 C94 28 92 58 50 86 Z',
  target: 'M50 14 A36 36 0 1 1 49.9 14 M50 34 A16 16 0 1 1 49.9 34', pen: 'M14 86 L20 62 L68 14 L86 32 L38 80 Z M58 24 L76 42', photo: 'M10 28 H30 L38 16 H62 L70 28 H90 V84 H10 Z M50 40 A16 16 0 1 1 49.9 40', cart: 'M6 14 H20 L32 62 H78 L90 28 H24 M36 78 A7 7 0 1 1 35.9 78 M72 78 A7 7 0 1 1 71.9 78', eye: 'M6 50 C24 16 76 16 94 50 C76 84 24 84 6 50 Z M50 36 A14 14 0 1 1 49.9 36', spark: 'M50 8 L60 40 L92 50 L60 60 L50 92 L40 60 L8 50 L40 40 Z',
};
const Icon: React.FC<{d: keyof typeof IC; s: number; c?: string; w?: number}> = ({d, s, c = C.navy, w = 8}) => <svg width={s} height={s} viewBox="0 0 100 100" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={{flexShrink: 0, overflow: 'visible'}}><path d={IC[d]} /></svg>;
const Tag: React.FC<{children: React.ReactNode; c?: string; bg?: string; s?: number}> = ({children, c = C.navy, bg = '#fff', s = 34}) => <span style={{...txt(s, 800, c), background: bg, borderRadius: s * 1.4, padding: `${s * 0.24}px ${s * 0.7}px`, whiteSpace: 'nowrap', display: 'inline-block'}}>{children}</span>;
const Swatches: React.FC<{sel: number; s: number}> = ({sel, s}) => <div style={{display: 'flex', gap: s * 0.3}}>{(['#2F5D50', '#C69A62', '#E2772E']).map((c, i) => <span key={c} style={{width: s, height: s, borderRadius: s, background: c, border: `${s * 0.09}px solid #fff`, outline: `${s * 0.09}px solid ${i === sel ? C.blue : 'transparent'}`, boxSizing: 'border-box'}} />)}</div>;
const Line: React.FC<{w: number | string; h?: number; c?: string}> = ({w, h = 20, c = '#D5DCE2'}) => <div style={{width: w, height: h, borderRadius: h, background: c}} />;

/** 1. SCRIPT scene 1: a candle alone in the dark; each word gives it more light. */
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const [li, de, un, ch] = [at(0, 'listing'), at(0, 'discovered'), at(0, 'understood'), at(0, 'chosen')];
  const lit = 0.35 * lin(f, de, de + 8) + 0.35 * lin(f, un, un + 8) + 0.3 * lin(f, ch, ch + 8);
  const z = 1 + 0.05 * Math.sin(f / 30) + 0.12 * lit;
  return (
    <AbsoluteFill>
      <World i={0} />
      <Heads dark out top={118} size={160} mark={4} items={[['', 'Your products', -40, -30], ['deserve more than', 'A listing', at(0, 'deserve'), li], ['they deserve to be', 'Discovered', at(0, 'they'), de], ['', 'Understood', un - 4, un], ['and', 'Chosen', at(0, 'and'), ch]]} />
      <div style={{position: 'absolute', left: 540 - 520, top: 930 - 520, width: 1040, height: 1040, borderRadius: 1040, background: 'radial-gradient(circle, rgba(255,190,90,.75), rgba(255,170,70,.25) 45%, transparent 68%)', opacity: lit, scale: String(1 + 0.03 * Math.sin(f / 5))}} />
      <div style={{position: 'absolute', left: 240, top: 620 + Math.sin(f / 16) * 8, scale: String(z)}}><Item size={600}><Candle lit={lit} dull={f < de} plain={f < un} /></Item></div>
      {f < de + 6 ? <div style={{...center, position: 'absolute', left: 340, top: 1240, width: 400, height: 110, borderRadius: 24, background: '#D6D9DC', ...txt(52, 900, '#6B7278'), opacity: (0.4 + 0.6 * lin(f, 10, 16)) * (1 - lin(f, de, de + 6))}}>Item 0047</div> : null}
      {f >= un ? <>{([['Cedar', 90, 720], ['Burns slowly', 690, 660], ['Hand poured', 700, 1130]] as [string, number, number][]).map(([t, x, y], i) => <div key={t} style={{position: 'absolute', left: x, top: y + Math.sin(f / 12 + i) * 7, opacity: lin(f, un + i * 4, un + 5 + i * 4), scale: String(snap(f, un + i * 4)), zIndex: 3}}><Tag s={44} bg="#FFF4DF" c={COCOA}>{t}</Tag></div>)}</> : null}
      {f >= ch ? <div style={{position: 'absolute', left: 100, top: 1100, zIndex: 4, scale: String(snap(f, ch)), rotate: `${-6 + Math.sin(f / 9) * 2}deg`}}><div style={{...center, gap: 18, background: C.cyan, borderRadius: 70, padding: '18px 36px', ...txt(54, 900, C.night)}}><Icon d="heart" s={52} c={C.night} w={10} />Mine</div></div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 2. The same candle on two pages. */
export const Two: React.FC = () => {
  const f = useCurrentFrame();
  const [tw2, ca, lg, ot, gl, sc, si] = [at(1, 'two'), at(1, 'candle', 1), at(1, 'large'), at(1, 'the'), at(1, 'glow'), at(1, 'scent'), at(1, 'size')];
  const o = f >= ot;
  return (
    <AbsoluteFill>
      <World i={1} />
      <Heads dark out top={118} size={160} mark={2} items={[['same candle,', 'Two pages', 0, tw2], ['one says', '“Candle, large”', at(1, 'one'), ca], ['the other', 'Shows it', ot, at(1, 'shows')]]} />
      <Rise a={-6} box={[50, 450, 440, 970]} from={[-240, 0]} style={{borderRadius: 50, overflow: 'hidden', background: '#ECEEF0', opacity: lin(f, -6, 1) * (o ? 0.6 : 1), scale: String(o ? 0.95 : 1)}}><div style={{height: 500}}><Photo good={false} /></div><div style={{padding: '34px 34px', display: 'grid', gap: 24}}><div style={txt(58, 900, '#59626A')}>{f >= ca ? 'Candle' : ' '}</div><div style={txt(48, 700, '#7C868E')}>{f >= lg ? 'Large' : ' '}</div><Line w={200} /><Line w={260} /></div></Rise>
      <Rise a={-2} box={[520, 450, 510, 970]} from={[240, 0]} style={{borderRadius: 50, overflow: 'hidden', border: `8px solid ${o ? AMBER : '#fff'}`, boxShadow: o ? '0 0 110px rgba(255,180,80,.55)' : card.boxShadow}}><div style={{height: 500, position: 'relative'}}><Photo lit={lin(f, gl, gl + 6)} zoom={1 + 0.08 * glide(f, gl)} /><div style={{position: 'absolute', inset: 0, background: '#0A1020', opacity: 0.55 * (1 - lin(f, gl, gl + 8))}} /></div>
        <div style={{padding: '26px 30px', display: 'grid', gap: 20}}><div style={txt(48, 900)}>Cedar candle</div>
          {([['Soft evening glow', gl], ['Warm cedar wood', sc], ['9 cm, burns 40 hours', si]] as [string, number][]).map(([t, a]) => <div key={t} style={{display: 'flex', alignItems: 'center', gap: 16, height: 66, ...txt(37, 800), whiteSpace: 'nowrap', opacity: 0.25 + 0.75 * lin(f, a, a + 5)}}>{f >= a ? <Tick size={48} on={snap(f, a)} /> : <span style={{width: 48, height: 48, borderRadius: 48, background: '#E1E7EC'}} />}{f >= a ? t : ''}</div>)}</div></Rise>
      <Note dark />
    </AbsoluteFill>
  );
};

/** 3. SCRIPT scene 2: three weak points, and a product that fades into the shelf. */
export const Weak: React.FC = () => {
  const f = useCurrentFrame();
  const [de, vi, pr, le, un, cu, uc] = [at(2, 'descriptions'), at(2, 'visuals'), at(2, 'promotions'), at(2, 'leave'), at(2, 'unnoticed'), at(2, 'customers'), at(2, 'uncertain')];
  const fade = lin(f, le, un + 6);
  const W: [string, string, number, keyof typeof IC][] = [['Poor', 'descriptions', de, 'pen'], ['Weak', 'visuals', vi, 'photo'], ['Wrong', 'promotions', pr, 'target']];
  return (
    <AbsoluteFill>
      <World i={2} />
      <Heads dark out top={118} size={155} mark={4} items={[['poor', 'Descriptions', 0, de], ['weak', 'Visuals', at(2, 'weak'), vi], ['ads that', 'Do not work', at(2, 'ineffective'), pr], ['good products go', 'Unnoticed', le, un], ['and customers feel', 'Unsure', cu, uc]]} />
      <div style={{...card, position: 'absolute', left: 60, top: 450, width: 960, height: 500, borderRadius: 54, background: 'rgba(24,34,56,.92)', border: '4px solid #46557A', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 74, height: 24, background: '#7C5A44'}} />
        {[0, 1, 2, 3, 4].map((i) => { const me = i === 2; return <div key={i} style={{position: 'absolute', left: -20 + i * 190, top: 128 + (me ? -10 : 0), opacity: me ? 1 - 0.7 * fade : 0.55}}><Item size={me ? 280 : 250}><Candle scent={me ? 'cedar' : 'vanilla'} lit={me ? 1 - fade : 0} dull={!me} /></Item></div>; })}
        {(['ivy', 'ben'] as Who[]).map((w, i) => { const x = i ? mix(1050, -260, tw(f, le - 4, un + 14)) : mix(-260, 1050, tw(f, le, un + 18)); return <div key={w} style={{position: 'absolute', left: x, top: 300 - i * 6, zIndex: 3}}><Face who={w} size={176} mood={0.2} /></div>; })}
        {f >= cu - 4 ? <div style={{position: 'absolute', left: 640, top: 40, display: 'flex', alignItems: 'center', gap: 16, scale: String(snap(f, cu - 4)), zIndex: 4}}><Face who="rosa" size={210} ring={C.red} mood={-0.7} /><span style={{...txt(130, 900, '#FFB3A8'), scale: String(1 + 0.08 * Math.sin(f / 5))}}>?</span></div> : null}
      </div>
      {W.map(([a, b, t, ic], i) => <Rise key={b} a={-4 + i * 4} box={[60 + i * 325, 1000, 310, 420]} style={{...card, ...center, flexDirection: 'column', gap: 16, borderRadius: 46, background: f >= t ? '#3A1C24' : '#fff', border: `6px solid ${f >= t ? C.red : '#fff'}`, rotate: f >= t ? `${(i - 1) * 2 + Math.sin((f - t) * 1.3) * 7 * Math.exp(-(f - t) / 7)}deg` : undefined}}><Icon d={ic} s={130} c={f >= t ? '#FF9C8F' : C.navy} /><div style={{textAlign: 'center'}}><div style={txt(50, 900, f >= t ? '#FFD9D3' : C.navy)}>{a}</div><div style={txt(42, 700, f >= t ? '#F2B0A6' : C.slate)}>{b}</div></div>{f >= t ? <span style={{position: 'absolute', right: -14, top: -18}}><Tick size={82} bad on={snap(f, t)} /></span> : null}</Rise>)}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 4. Three questions the page does not answer. */
export const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const [bi, sm, one, qu, sh, on] = [at(3, 'big'), at(3, 'smell'), at(3, 'one'), at(3, 'quiet'), at(3, 'shopper'), at(3, 'on.')];
  const go = tw(f, sh, on + 14);
  const Q: [string, number, number, number][] = [['How big?', bi, 500, 480], ['What scent?', sm, 560, 660], ['Which one?', one, 500, 840]];
  return (
    <AbsoluteFill>
      <World i={3} />
      <Heads dark out top={118} size={160} mark={4} items={[['', 'How big?', 0, bi], ['', 'What scent?', at(3, 'what'), sm], ['', 'Which one?', at(3, 'which'), one], ['if the page stays', 'Quiet', at(3, 'if'), qu], ['the shopper', 'Moves on', sh, at(3, 'moves')]]} />
      <Rise a={-6} box={[60, 450, 420, 960]} from={[-240, 0]} style={{borderRadius: 50, overflow: 'hidden', background: '#ECEEF0'}}><div style={{height: 470}}><Photo good={false} /></div><div style={{padding: 32}}><div style={txt(56, 900, '#59626A')}>Candle</div><div style={{display: 'flex', gap: 16, margin: '26px 0'}}>{['A', 'B', 'C'].map((t) => <span key={t} style={{...center, width: 104, height: 88, borderRadius: 22, border: '5px solid #B9C0C6', ...txt(44, 900, '#8B949B'), background: '#fff', boxSizing: 'border-box', scale: String(f >= one ? 1 + 0.07 * Math.sin((f - one) / 3 + t.charCodeAt(0)) * Math.exp(-(f - one) / 30) : 1)}}>{t}</span>)}</div><div style={{...center, height: 110, borderRadius: 30, border: '5px dashed #B9C0C6', ...txt(42, 800, '#8B949B'), opacity: lin(f, qu - 6, qu)}}>No answer</div></div></Rise>
      {Q.map(([t, a, x, y]) => f >= a - 4 ? <div key={t} style={{...center, position: 'absolute', left: x, top: y + Math.sin(f / 13 + y) * 6, height: 140, padding: '0 50px', borderRadius: '70px 70px 70px 14px', background: '#fff', ...txt(60, 900), whiteSpace: 'nowrap', scale: String(snap(f, a - 4)), transformOrigin: '0 100%', opacity: 1 - 0.6 * lin(f, qu, qu + 10), zIndex: 3}}>{t}</div> : null)}
      <div style={{position: 'absolute', left: mix(620, 1200, go), top: 1080 - Math.abs(Math.sin(f / 4)) * 10 * (go > 0 && go < 1 ? 1 : 0), zIndex: 4}}><Face who="ivy" size={300} ring={f >= qu ? C.red : AMBER} mood={mix(0.9, -0.9, lin(f, bi, qu))} /></div>
      {f >= on + 4 ? <div style={{position: 'absolute', left: 600, top: 1170}}><Pill at={on + 4} tone="bad" size={60}>Gone</Pill></div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 5. SCRIPT scene 3: four roads lead to one product. */
export const Roads: React.FC = () => {
  const f = useCurrentFrame();
  const [pr, se, ma, us, ex, de] = [at(4, 'promotes'), at(4, 'search'), at(4, 'marketplace'), at(4, 'useful'), at(4, 'experiences'), at(4, 'decisions')];
  const R: [string, string, number, keyof typeof IC, string, number, number][] = [['Search', 'people find it', se, 'search', '#CFE8FF', 60, 450], ['Marketplace', 'ads in shops', ma, 'shop', '#FFE3B0', 570, 450], ['Content', 'useful answers', us, 'book', '#F9D3CB', 60, 1180], ['Experience', 'easy to choose', ex, 'heart', '#D3EBDD', 570, 1180]];
  const n = R.filter((r) => f >= r[2]).length;
  return (
    <AbsoluteFill>
      <World i={4} />
      <Heads out top={118} size={155} mark={5} items={[['e-commerce marketing', 'Promotes', 0, pr], ['through', 'Search', at(4, 'through'), se], ['marketplace', 'Ads', ma, at(4, 'advertising')], ['useful', 'Content', us, at(4, 'content')], ['and a good', 'Experience', at(4, 'and'), ex], ['so people can', 'Decide', at(4, 'support'), de]]} />
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}} fill="none" strokeLinecap="round">{R.map(([t, , a, , , x, y]) => { const d = `M${x + 225} ${y > 800 ? y : y + 240} L540 940`; return <g key={t}><path d={d} stroke="#fff" strokeWidth="40" opacity={lin(f, a - 2, a + 3)} /><path d={d} stroke={AMBER} strokeWidth="20" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tw(f, a, a + 12)} /></g>; })}</svg>
      <div style={{...center, position: 'absolute', left: 340, top: 735, width: 400, height: 400, borderRadius: 400, background: '#fff', border: `12px solid ${f >= de ? C.cyan : AMBER}`, boxSizing: 'border-box', boxShadow: `0 0 ${40 + n * 24}px rgba(255,180,80,.7)`, scale: String(glide(f, -4) * (1 + 0.05 * Math.sin(Math.PI * lin(f, de, de + 12))))}}><Item size={330}><Candle lit={0.25 + n * 0.19} /></Item></div>
      {R.map(([t, d, a, ic, c, x, y], i) => { const on = f >= a - 3; return <Rise key={t} a={-4 + i * 4} box={[x, y, 450, 240]} from={[x < 300 ? -240 : 240, 0]} style={{borderRadius: 48, display: 'flex', alignItems: 'center', gap: 22, padding: '0 24px', border: `7px solid ${on ? c : '#fff'}`, scale: String(1 + 0.05 * Math.sin(Math.PI * lin(f, a - 3, a + 9)))}}><span style={{...center, width: 124, height: 124, borderRadius: 124, background: on ? c : '#E8EDF1', flexShrink: 0}}><Icon d={ic} s={68} c={on ? COCOA : '#9FACB7'} /></span><div><div style={{...txt(t.length > 9 ? 40 : 48, 900, on ? C.navy : '#8C9BA8')}}>{t}</div><div style={txt(34, 700, on ? C.slate : '#9FACB7')}>{d}</div></div></Rise>; })}
    </AbsoluteFill>
  );
};

/** 6. One phone, one smooth path. */
export const PathTo: React.FC = () => {
  const f = useCurrentFrame();
  const a = [at(5, 'find'), at(5, 'open'), at(5, 'details'), at(5, 'cart')];
  const k = hop(f, [[-10, 0], [a[1] - 6, 1], [a[2] - 8, 2], [a[3] - 14, 3]], glide);
  const L: [string, keyof typeof IC][] = [['Find', 'search'], ['Open', 'eye'], ['Details', 'pen'], ['Cart', 'cart']];
  const add = lin(f, a[3] - 4, a[3] + 8);
  const pane = (i: number, c: React.ReactNode) => <div key={i} style={{position: 'absolute', left: (i - k) * 560, top: 0, width: 560, height: '100%', background: '#fff'}}>{c}</div>;
  return (
    <AbsoluteFill>
      <World i={5} />
      <Heads out top={118} size={155} mark={4} items={[['one', 'Smooth path', 0, at(5, 'smooth')], ['they', 'Find it', a[0] - 4, a[0]], ['they', 'Open it', a[1] - 4, a[1]], ['they see the', 'Details', at(5, 'see'), a[2]], ['and add it to the', 'Cart', at(5, 'add'), a[3]]]} />
      <Rise a={-6} box={[90, 440, 590, 990]} style={{borderRadius: 70, border: '15px solid #0C1826', overflow: 'hidden', boxShadow: '0 40px 90px rgba(60,40,20,.4)'}}>
        {pane(0, <div style={{padding: '50px 30px'}}><div style={{display: 'flex', alignItems: 'center', gap: 18, height: 96, borderRadius: 60, border: `5px solid ${C.blue}`, padding: '0 28px', ...txt(40, 800)}}><Icon d="search" s={46} c={C.blue} w={11} />{'cedar candle'.slice(0, Math.max(0, Math.floor((f - 8) / 2)))}</div><div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 34}}>{(['cedar', 'vanilla', 'citrus', 'cedar'] as Scent[]).map((s, i) => <div key={i} style={{borderRadius: 30, overflow: 'hidden', border: `7px solid ${i === 0 && f >= a[0] ? AMBER : '#EEF1F4'}`, opacity: lin(f, 14 + i * 4, 22 + i * 4) * (i && f >= a[0] ? 0.5 : 1)}}><div style={{height: 220}}><Photo scent={s} good={i < 3} /></div><div style={{padding: 16}}><Line w={150} /></div></div>)}</div></div>)}
        {pane(1, <><div style={{height: 600}}><Photo zoom={1.05 + 0.06 * Math.sin(f / 20)} /></div><div style={{padding: '30px 34px'}}><div style={txt(50, 900)}>Cedar candle</div><div style={{...txt(36, 700, C.slate), marginTop: 8}}>A calm cedar evening</div><div style={{marginTop: 26}}><Swatches sel={0} s={70} /></div></div></>)}
        {pane(2, <div style={{padding: '44px 34px'}}><div style={txt(50, 900)}>The details</div>{[['Scent', 'Cedar'], ['Size', '9 cm'], ['Burn time', '40 hours'], ['Wax', 'Soy'], ['Delivery', '3 days']].map(([q, v], i) => <div key={q} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 118, borderBottom: '4px solid #EEF1F4', ...txt(40, 700, C.slate), opacity: lin(f, a[2] - 6 + i * 3, a[2] + i * 3)}}>{q}<b style={txt(42, 900)}>{v}</b></div>)}</div>)}
        {pane(3, <div style={{padding: '44px 34px'}}><div style={{...txt(50, 900), display: 'flex', alignItems: 'center', gap: 20}}><Icon d="cart" s={64} />Your cart</div><div style={{height: 380, borderRadius: 40, background: CREAM, marginTop: 30, overflow: 'hidden', ...center}}><div style={{translate: `0 ${(1 - glide(f, a[3] - 4)) * -400}px`}}><Item size={330}><Candle /></Item></div></div><div style={{...txt(42, 900), marginTop: 28}}>Cedar candle, 1</div><div style={{...center, height: 116, borderRadius: 60, marginTop: 30, background: add > 0.5 ? C.cyan : C.blue, ...txt(46, 900, C.night)}}>{add > 0.5 ? 'Added' : 'Add to cart'}</div></div>)}
      </Rise>
      {L.map(([t, ic], i) => { const on = f >= a[i] - 3; return <div key={t} style={{...center, flexDirection: 'column', position: 'absolute', left: 745, top: 460 + i * 246, width: 260, height: 220, opacity: lin(f, i * 3, 8 + i * 3)}}>{i ? <div style={{position: 'absolute', top: -36, width: 14, height: 44, borderRadius: 14, background: on ? AMBER : '#fff'}} /> : null}<span style={{...center, width: 150, height: 150, borderRadius: 150, background: on ? AMBER : '#fff', border: '8px solid #fff', boxSizing: 'border-box', boxShadow: '0 16px 34px rgba(60,40,20,.2)', scale: String(1 + 0.14 * Math.sin(Math.PI * lin(f, a[i] - 3, a[i] + 9)))}}><Icon d={ic} s={76} c={on ? COCOA : '#A9B4BD'} /></span><span style={{...txt(42, 900, on ? C.navy : '#8C9BA8'), background: '#fff', borderRadius: 40, padding: '2px 26px', marginTop: -14}}>{t}</span></div>; })}
      <Note />
    </AbsoluteFill>
  );
};

/** 7. The one outside fact: an AI helper reads two thirds of a page. */
export const Reads: React.FC = () => {
  const f = useCurrentFrame();
  const [as, ad, re, th, av] = [at(6, 'ask'), at(6, 'adobe'), at(6, 'read'), at(6, 'two'), at(6, 'average')];
  const scan = tw(f, re - 6, th + 16) * 0.66;
  const H = 700;
  const row = (i: number) => (i + 0.6) / 9 < scan;
  return (
    <AbsoluteFill>
      <World i={6} />
      <Heads out top={118} size={160} mark={2} items={[['now shoppers', 'Ask AI', 0, as], ['an Adobe study: AI could read only', 'Two thirds', ad, th], ['of the average US', 'Product page', at(6, 'of'), at(6, 'product')]]} />
      <Rise a={-4} box={[60, 440, 960, 990]} style={{borderRadius: 54}}>
        <div style={{position: 'absolute', left: 44, right: 44, top: 36, height: 130, display: 'flex', alignItems: 'center', gap: 24, opacity: 1}}><Face who="ivy" size={120} ring={AMBER} /><div style={{...txt(44, 800), background: '#EAF4FF', borderRadius: '44px 44px 44px 10px', padding: '22px 34px', scale: String(snap(f, 6)), transformOrigin: '0 50%'}}>Find me a calm cedar candle</div></div>
        <div style={{position: 'absolute', left: 44, top: 196, width: 470, height: H, borderRadius: 34, background: '#F4F6F8', overflow: 'hidden', border: '5px solid #DDE4EA', boxSizing: 'border-box'}}>
          {Array.from({length: 9}, (_, i) => { const on = row(i); const miss = f >= th + 14 && !on; return <div key={i} style={{position: 'absolute', left: 24, right: 24, top: 18 + i * 75, height: 58, borderRadius: 16, background: on ? '#BDF5F5' : miss ? '#F7D9D4' : '#fff', display: 'flex', alignItems: 'center', gap: 18, padding: '0 18px'}}><span style={{width: 30, height: 30, borderRadius: 10, background: on ? C.blue : miss ? C.red : '#D5DCE2'}} /><Line w={[250, 300, 210, 280, 240, 300, 200, 270, 230][i]} h={16} c={on ? '#4DA9C9' : miss ? '#E2A79E' : '#D5DCE2'} /></div>; })}
          {f >= re - 6 ? <div style={{position: 'absolute', left: 0, right: 0, top: H * scan - 8, height: 14, background: C.cyan, boxShadow: `0 0 40px 10px ${C.cyan}`}} /> : null}
        </div>
        <div style={{...center, flexDirection: 'column', gap: 24, position: 'absolute', left: 540, top: 196, width: 390, height: H}}><div style={{...center, width: 190, height: 190, borderRadius: 190, background: C.night, scale: String(1 + 0.05 * Math.sin(f / 7)), rotate: `${Math.sin(f / 20) * 8}deg`}}><Icon d="spark" s={110} c={C.cyan} w={7} /></div>{f >= th - 6 ? <><Odometer to={66} at={th - 6} frames={22} suffix="%" style={{fontSize: 170, color: C.navy}} /><div style={{...txt(44, 800, '#41566A'), textAlign: 'center'}}>of the page could be read by AI tools</div></> : <div style={{...txt(48, 800, '#41566A'), textAlign: 'center'}}>What can AI read?</div>}</div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 26, textAlign: 'center', ...txt(34, 700, '#41566A'), opacity: lin(f, ad, ad + 8)}}>Source: Adobe, US retail sites</div>
        {f >= av ? <div style={{position: 'absolute', left: 44, top: 196 + 9 + H * 0.66, width: 470, textAlign: 'center', opacity: lin(f, av, av + 6)}}><Tag s={36} bg={C.red} c="#fff">AI could not read this</Tag></div> : null}
      </Rise>
    </AbsoluteFill>
  );
};

/** 8. SCRIPT scene 4: five services arrive as parcels on the belt. */
export const Parcels: React.FC = () => {
  const f = useCurrentFrame();
  const g = at(7, 'support');
  const S: [string, string, number, keyof typeof IC, string][] = [['Marketplace', 'optimisation', at(7, 'marketplace'), 'shop', '#FFE3B0'], ['Product ads', 'to the right people', at(7, 'targeted'), 'target', '#CFE8FF'], ['Descriptions', 'that say why', at(7, 'compelling'), 'pen', '#F9D3CB'], ['Visuals', 'professional photos', at(7, 'professional'), 'photo', '#D3EBDD'], ['Content', 'that helps people buy', at(7, 'conversion-focused'), 'book', '#E6DAF3']];
  return (
    <AbsoluteFill>
      <World i={7} />
      <Heads out top={118} size={165} items={[['at AI Growth Pilot', 'We support', at(7, 'at'), g]]} />
      <div style={{...center, ...abs(120, 560, 840, 660), borderRadius: 70, background: C.night, boxShadow: '0 40px 90px rgba(6,20,35,.35)', opacity: lin(f, 0, 7) * (1 - lin(f, S[0][2] - 7, S[0][2])), scale: String(1 - 0.2 * glide(f, S[0][2] - 7))}}><Logo w={700} /></div>
      {S.map(([t, d, a, ic, c], i) => { if (f < a - 6) return null; const p = glide(f, a - 6), open = snap(f, a + 1); return <div key={t} style={{position: 'absolute', left: 60, top: 440 + i * 200, width: 960, height: 182, translate: `${(1 - p) * (i % 2 ? 900 : -900)}px 0`, filter: speedBlur((x) => 900 * glide(x, a - 6), f, 0.06, 12)}}>
        <div style={{...card, position: 'absolute', inset: 0, borderRadius: 40, background: '#fff', border: `7px solid ${c}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 34, paddingLeft: 230}}><div style={{opacity: lin(f, a, a + 6), translate: `${(1 - open) * -40}px 0`}}><div style={txt(58, 900)}>{t}</div><div style={txt(40, 700, C.slate)}>{d}</div></div></div>
        <div style={{position: 'absolute', left: 20, top: -4}}><Item size={190}><Parcel /></Item></div><div style={{...center, position: 'absolute', left: 50, top: 28 - open * 12, width: 128, height: 128, borderRadius: 128, background: c, border: '7px solid #fff', boxSizing: 'border-box', scale: String(open)}}><Icon d={ic} s={66} c={COCOA} /></div>
      </div>; })}
    </AbsoluteFill>
  );
};

/** 9. Shopper words become a title and a benefit. */
export const Words: React.FC = () => {
  const f = useCurrentFrame();
  const [wo, us, ti, be, ca, cm, ev] = [at(8, 'words'), at(8, 'use'), at(8, 'title'), at(8, 'benefit'), at(8, 'candle'), at(8, 'calm'), at(8, 'evening')];
  const W: [string, boolean, number, number][] = [['cedar candle', true, 80, 470], ['relaxing', true, 480, 470], ['item 0047', false, 750, 470], ['small gift', true, 80, 590], ['wax unit', false, 400, 590], ['for evenings', true, 660, 590]];
  return (
    <AbsoluteFill>
      <World i={8} />
      <Heads out top={118} size={155} mark={4} items={[['start with', 'Real words', 0, wo], ['then a', 'Clear title', at(8, 'then'), ti], ['and one', 'Real benefit', at(8, 'and'), be], ['not just', '“Candle”', at(8, 'not'), ca], ['a calm', 'Cedar evening', at(8, 'a', 2), cm]]} />
      {W.map(([t, ok, x, y], i) => { const sel = f >= us - 4 + i * 2; return <div key={t} style={{position: 'absolute', left: x, top: y + Math.sin(f / 14 + i) * 5, opacity: lin(f, 2 + i * 4, 8 + i * 4) * (sel && !ok ? 0.35 : 1), scale: String(snap(f, 2 + i * 4))}}><Tag s={42} bg={sel && ok ? AMBER : '#fff'} c={sel && ok ? COCOA : C.navy}>{sel && !ok ? <s>{t}</s> : t}</Tag></div>; })}
      <Rise a={2} box={[60, 720, 960, 700]} style={{borderRadius: 54, overflow: 'hidden', display: 'flex'}}>
        <div style={{width: 400, height: '100%', position: 'relative'}}><Photo lit={lin(f, cm, cm + 8)} zoom={1 + 0.12 * lin(f, cm, ev + 30)} /><div style={{position: 'absolute', inset: 0, background: '#0A1020', opacity: 0.4 * (1 - lin(f, cm, cm + 10))}} /></div>
        <div style={{flex: 1, padding: '44px 40px'}}>
          <div style={txt(34, 700, C.slate)}>Title</div>
          <div style={{...txt(56, 900), minHeight: 140, marginTop: 6}}>{f >= ti - 4 ? 'Cedar candle, slow burning'.slice(0, Math.floor((f - ti + 4) * 1.3)) : <s style={{color: '#A9B4BD'}}>Item 0047</s>}</div>
          <div style={{...txt(34, 700, C.slate), marginTop: 30}}>Why you want it</div>
          <div style={{minHeight: 200, marginTop: 10}}>{f < be - 4 ? <div style={{display: 'grid', gap: 20, paddingTop: 16}}><Line w={400} /><Line w={320} /></div> : f < cm - 4 ? <div style={txt(56, 900, '#8C9BA8')}>{f >= ca + 8 ? <s>Candle</s> : 'Candle'}</div> : <div style={{fontFamily: serif, fontStyle: 'italic', fontWeight: 600, fontSize: 72, lineHeight: 1.1, color: PINE, opacity: lin(f, cm - 4, cm + 4), translate: `0 ${(1 - glide(f, cm - 4)) * 40}px`}}>A calm cedar evening</div>}</div>
          {f >= ev ? <div style={{scale: String(snap(f, ev)), transformOrigin: '0 50%', marginTop: 10}}><Tag s={42} bg={C.cyan} c={C.night}>Now I want it</Tag></div> : null}
        </div>
      </Rise>
      <Note />
    </AbsoluteFill>
  );
};

/** 10. An honest receipt and a short checkout. */
export const Receipt: React.FC = () => {
  const f = useCurrentFrame();
  const [ch, pr, ea, st, no, su] = [at(9, 'checkout'), at(9, 'price'), at(9, 'early'), at(9, 'steps'), at(9, 'no'), at(9, 'surprises')];
  const paper = 330 + 560 * glide(f, 0);
  return (
    <AbsoluteFill>
      <World i={9} />
      <Heads out top={118} size={155} mark={3} items={[['we make checkout', 'Easy', 0, at(9, 'easy')], ['show the', 'Full price', at(9, 'the'), at(9, 'full')], ['ask for', 'Few steps', at(9, 'few'), st], ['and', 'No surprises', no - 3, no]]} />
      <div style={{position: 'absolute', left: 60, top: 440, width: 500, height: 990}}><div style={{position: 'absolute', left: 30, right: 30, top: 50, height: paper, background: '#fff', boxShadow: '0 30px 70px rgba(60,40,20,.3)', overflow: 'hidden', clipPath: 'polygon(0 0,100% 0,100% 97%,92% 100%,84% 97%,76% 100%,68% 97%,60% 100%,52% 97%,44% 100%,36% 97%,28% 100%,20% 97%,12% 100%,4% 97%,0 100%)'}}><div style={{padding: '70px 34px 0'}}><div style={{display: 'flex', alignItems: 'center', gap: 16, ...txt(38, 900)}}><Hearth size={64} />Haven & Hearth</div>{[['Cedar candle', '$24', ch - 8], ['Delivery', '$6', pr - 6], ['Tax', '$3', pr + 2]].map(([q, v, a]) => <div key={String(q)} style={{display: 'flex', justifyContent: 'space-between', marginTop: 42, ...txt(42, 700, '#41566A'), opacity: lin(f, Number(a), Number(a) + 6)}}>{q}<b style={txt(44, 900)}>{v}</b></div>)}<div style={{borderTop: '6px dashed #C9D2DA', marginTop: 44, paddingTop: 34, display: 'flex', justifyContent: 'space-between', alignItems: 'center', ...txt(50, 900), opacity: lin(f, ea - 4, ea + 2)}}>Total<span style={{...txt(80, 900), background: `linear-gradient(90deg, ${C.cyan} ${100 * lin(f, ea, ea + 10)}%, transparent 0)`, padding: '0 12px'}}>$33</span></div><div style={{display: 'flex', gap: 7, marginTop: 50, height: 110, justifyContent: 'center', opacity: lin(f, ea + 6, ea + 14)}}>{Array.from({length: 26}, (_, i) => <span key={i} style={{width: 4 + ((i * 7) % 5) * 2, background: '#0C1826'}} />)}</div></div></div><div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 96, borderRadius: 34, background: COCOA, ...center}}><div style={{width: 420, height: 16, borderRadius: 16, background: '#1F1310'}} /></div></div>
      {['Address', 'Payment', 'Done'].map((t, i) => { const a = st - 6 + i * 7, on = f >= a; return <React.Fragment key={t}>{i ? <div style={{position: 'absolute', left: 783, top: 480 + i * 210 - 56, width: 16, height: 62, borderRadius: 16, background: on ? C.blue : '#fff'}} /> : null}<Rise a={6 + i * 4} box={[600, 480 + i * 210, 420, 160]} from={[260, 0]} style={{borderRadius: 46, display: 'flex', alignItems: 'center', gap: 26, padding: '0 28px', border: `6px solid ${on ? C.blue : '#fff'}`}}><span style={{...center, width: 96, height: 96, borderRadius: 96, background: on ? C.blue : '#E3E9EE', ...txt(50, 900, on ? C.night : '#8C9BA8'), flexShrink: 0}}>{on ? <Tick size={96} on={snap(f, a)} /> : i + 1}</span><span style={txt(50, 900, on ? C.navy : '#8C9BA8')}>{t}</span></Rise></React.Fragment>; })}
      {f >= su - 4 ? <div style={{position: 'absolute', left: 590, top: 1140, width: 440, display: 'flex', alignItems: 'center', gap: 24, scale: String(snap(f, su - 4))}}><Face who="ben" size={230} ring={C.cyan} mood={1.3} /><Tag s={42} bg="#fff">Easy</Tag></div> : null}
      <Note />
    </AbsoluteFill>
  );
};

/** 11. SCRIPT scene 5: one listing is rebuilt part by part, on desktop and phone. */
export const Remake: React.FC = () => {
  const f = useCurrentFrame();
  const [ha, sp, ph, sc, op, co, ca] = [at(10, 'haven'), at(10, 'sparse'), at(10, 'photography'), at(10, 'scent'), at(10, 'options'), at(10, 'coordinated'), at(10, 'campaigns')];
  const w = tw(f, ph - 10, ph + 6);
  const sel = f < op ? 0 : Math.floor((f - op) / 13) % 3;
  const s = (['cedar', 'vanilla', 'citrus'] as Scent[])[sel];
  const name = ['Cedar', 'Vanilla', 'Citrus'][sel], note = ['Calm wood, like a quiet cabin', 'Soft and sweet, like baking', 'Fresh orange, like morning'][sel];
  const photo = <div style={{position: 'relative', width: '100%', height: '100%'}}><Photo good={false} /><div style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - w * 100}% 0 0)`}}><Photo scent={s} zoom={1 + 0.04 * Math.sin(f / 14)} /></div>{w > 0 && w < 1 ? <div style={{position: 'absolute', top: 0, bottom: 0, left: `${w * 100}%`, width: 10, background: '#fff'}} /> : null}</div>;
  return (
    <AbsoluteFill>
      <World i={10} />
      <Heads out top={118} size={155} mark={5} items={[['imagine', 'Haven & Hearth', 0, ha], ['with', 'Empty listings', sp - 4, sp], ['now with real', 'Photos', at(10, 'consistent'), ph], ['helpful', 'Descriptions', at(10, 'helpful'), at(10, 'descriptions')], ['clear', 'Options', at(10, 'clear'), op], ['and planned', 'Campaigns', at(10, 'and'), ca]]} />
      <Rise a={-4} box={[70, 436, 940, 116]} style={{borderRadius: 80, background: COCOA, border: 0, display: 'flex', alignItems: 'center', gap: 24, padding: '0 22px'}}><Hearth size={84} /><span style={txt(50, 900, '#fff')}>Haven & Hearth</span></Rise>
      <Rise a={0} box={[60, 580, 640, 840]} style={{borderRadius: 46, overflow: 'hidden'}}><div style={{height: 50, background: '#E7EDF2', display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 22}}>{[0, 1, 2].map((i) => <span key={i} style={{width: 16, height: 16, borderRadius: 16, background: '#B9C5CF'}} />)}</div><div style={{height: 410}}>{photo}</div><div style={{padding: '24px 32px'}}><div style={txt(48, 900, f >= sc - 4 ? C.navy : '#8C9BA8')}>{f >= sc - 4 ? `${name} candle` : 'Candle'}</div><div style={{...txt(38, 700, C.slate), marginTop: 8, height: 50, whiteSpace: 'nowrap'}}>{f >= sc ? note.slice(0, f < op ? Math.floor((f - sc) * 1.4) : 99) : 'Large'}</div>{f >= op - 6 ? <div style={{marginTop: 24, display: 'flex', alignItems: 'center', gap: 30, scale: String(snap(f, op - 6)), transformOrigin: '0 50%'}}><Swatches sel={sel} s={72} /></div> : <div style={{marginTop: 34}}><Line w={300} /></div>}<div style={{...center, height: 92, borderRadius: 50, marginTop: 28, background: f >= op ? C.blue : '#DCE4EA', ...txt(42, 900, f >= op ? C.night : '#8C9BA8')}}>Add to cart</div></div></Rise>
      <Rise a={4} box={[730, 640, 300, 600]} from={[240, 0]} style={{borderRadius: 48, border: '11px solid #0C1826', overflow: 'hidden'}}><div style={{height: 300}}>{photo}</div><div style={{padding: '18px 20px'}}><div style={txt(34, 900, f >= sc - 4 ? C.navy : '#8C9BA8')}>{f >= sc - 4 ? name : 'Candle'}</div><div style={{marginTop: 18, height: 46}}>{f >= op - 4 ? <Swatches sel={sel} s={44} /> : <Line w={150} />}</div><div style={{...center, height: 72, borderRadius: 40, marginTop: 26, background: f >= op ? C.blue : '#DCE4EA', ...txt(31, 900, f >= op ? C.night : '#8C9BA8')}}>Add to cart</div></div></Rise>
      {f >= co - 4 ? <div style={{position: 'absolute', left: 730, top: 1262, width: 300, display: 'grid', gap: 12}}>{['Search ad', 'Shop ad'].map((t, i) => <div key={t} style={{...center, height: 74, borderRadius: 40, background: AMBER, ...txt(38, 900, COCOA), scale: String(snap(f, co - 4 + i * 6))}}>{t}</div>)}</div> : null}
      <div style={{position: 'absolute', right: 34, top: 452, rotate: '5deg', zIndex: 5}}>{f < ph - 8 ? <Pill at={sp} tone="bad" size={52}>Before</Pill> : <Pill at={ph + 4} tone="good" size={52}>After</Pill>}</div>
      <Note />
    </AbsoluteFill>
  );
};

/** 12. SCRIPT scene 5, end: the shopper chooses with confidence. */
export const Choice: React.FC = () => {
  const f = useCurrentFrame();
  const [sh, inf, ch] = [at(11, 'shoppers'), at(11, 'informed'), at(11, 'choice')];
  return (
    <AbsoluteFill>
      <World i={11} />
      <Heads out top={118} size={160} mark={0} items={[['shoppers can make', 'A better choice', 0, inf]]} />
      {(['vanilla', 'cedar', 'citrus'] as Scent[]).map((s, i) => { const me = i === 1, on = f >= ch - 6; return <Rise key={s} a={-4 + i * 4} box={[50 + i * 330, me && on ? 460 : 500, 320, 560]} style={{borderRadius: 46, overflow: 'hidden', border: `8px solid ${me && on ? C.cyan : '#fff'}`, boxShadow: me && on ? `0 0 ${90 + 20 * Math.sin(f / 6)}px rgba(0,210,255,.65)` : card.boxShadow, opacity: lin(f, -4 + i * 4, 3 + i * 4) * (on && !me ? 0.6 : 1), zIndex: me ? 2 : 1}}><div style={{height: 380}}><Photo scent={s} zoom={me && on ? 1.12 : 1} /></div><div style={{textAlign: 'center', paddingTop: 22}}><div style={txt(50, 900)}>{{vanilla: 'Vanilla', cedar: 'Cedar', citrus: 'Citrus'}[s]}</div><div style={txt(34, 700, C.slate)}>{{vanilla: 'soft, sweet', cedar: 'calm, woody', citrus: 'fresh, bright'}[s]}</div></div></Rise>; })}
      <div style={{position: 'absolute', left: 150, top: 1110 + Math.sin(f / 10) * 7, display: 'flex', alignItems: 'center', gap: 34, scale: String(0.7 + 0.3 * snap(f, sh))}}><Face who="ivy" size={300} ring={AMBER} mood={1.4} />{f >= ch - 2 ? <div style={{...txt(62, 900), background: '#fff', borderRadius: '60px 60px 60px 12px', padding: '30px 46px', boxShadow: '0 20px 50px rgba(60,40,20,.25)', scale: String(snap(f, ch - 2)), transformOrigin: '0 100%'}}>Cedar is for me</div> : null}</div>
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
      <Heads dark top={620} size={150} mark={2} items={[['build an online', 'Experience', 0, at(12, 'experience')], ['that does your products', 'Justice', at(12, 'that'), at(12, 'justice')], ['make your products', 'Discoverable', at(12, 'make'), at(12, 'discoverable')]]} />
      <CommentBox word="SHOP" from={at(12, 'comment')} typeAt={at(12, 'shop')} />
    </AbsoluteFill>
  );
};
