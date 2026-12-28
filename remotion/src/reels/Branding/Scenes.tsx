import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {LEAD} from '../../kit/ReelFrame';
import {Backdrop, C, FPS, card, center, fontFamily, lin, pop, tw} from '../../kit/theme';
import {B, Bag, Bean, CAP, Cup, Example, Facade, LOB, Mark, MarkShape, Menu, Phone, Sign} from './brew';
import voice from './voice.json';

/** Scene-local frame at which a word is spoken, so visuals follow the voice even if it is re-recorded. */
const at = (beat: number, word: string) => {
  const b = voice.beats[beat];
  const w = b.words.find((x) => x.w.toLowerCase().startsWith(word));
  if (!w) throw new Error(`beat ${beat}: "${word}" is not in the script`);
  return Math.round(w.s * FPS) - (beat ? Math.round(b.start * FPS) - LEAD : 0);
};
const NIGHT = '#071422'; // the logo file's own background, so it blends in
const big: React.CSSProperties = {fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 0.98};

/** Official logo, cropped from the supplied file (never redrawn). */
export const Logo: React.FC<{w: number}> = ({w}) => {
  const k = w / 880;
  return (
    <div style={{width: w, height: 640 * k, position: 'relative'}}>
      {/* soft edges, so the file's own navy melts into ours */}
      <div style={{position: 'absolute', left: -85 * k, top: -65 * k, width: 1050 * k, height: 770 * k, overflow: 'hidden', mixBlendMode: 'lighten', maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent), linear-gradient(transparent, #000 8%, #000 92%, transparent)', maskComposite: 'intersect'}}>
        <Img src={staticFile('Branding/logo.jpg')} style={{position: 'absolute', width: 1290 * k, left: -120 * k, top: -235 * k}} />
      </div>
    </div>
  );
};

export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const up = tw(f, 6, 30);
  const split = 1680 - 820 * up;
  const reveal = tw(f, 24, 62);
  return (
    <AbsoluteFill style={{fontFamily, background: `linear-gradient(170deg, #FFFFFF, ${C.grey})`, color: C.night}}>
      <Example />
      <div style={{...big, position: 'absolute', left: 72, top: 370, fontSize: 124}}>
        Same
        <br />
        product.
      </div>
      <div style={{position: 'absolute', left: 640, top: 210 + (1 - up) * 300, scale: String(1 + (1 - up) * 0.22), transformOrigin: '50% 50%'}}>
        <Cup h={600} branded={false} spin={-170 + f * 1.6} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: split, height: 1060, background: `linear-gradient(170deg, ${B.plum2}, ${B.plum})`, overflow: 'hidden'}}>
        <div style={{...big, position: 'absolute', left: 72, top: 230, fontSize: 104, color: B.milk}}>
          {['Different', 'perception.'].map((x, i) => (
            <div key={x} style={{overflow: 'hidden', paddingBottom: 26, marginBottom: -18}}>
              <div style={{translate: `0px ${(1 - tw(f, 26 + i * 5, 46 + i * 5)) * 130}px`, color: i ? B.gold : B.milk}}>{x}</div>
            </div>
          ))}
        </div>
        <div style={{position: 'absolute', left: 640, top: 62}}>
          <Cup h={600} branded spin={-200 * (1 - reveal) + Math.sin(f / 26) * 7 * reveal} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Problem: React.FC = () => {
  const f = useCurrentFrame();
  const d = tw(f, at(1, 'distinctive'), at(1, 'communication') + 20);
  const dull = lin(f, at(1, 'struggle'), at(1, 'remembered'));
  const items: [React.ReactNode, number, number, number, number, number][] = [
    [<div style={{...center, width: 440, height: 300, background: '#F8FAFC', border: '9px solid #7F1D1D', fontFamily: LOB, fontSize: 82, color: '#B3261E'}}>Coffee Shop</div>, 72, 560, -9, -10, -10],
    [<Menu after={false} w={270} />, 640, 500, 8, 40, 26],
    [<Bag after={false} w={320} />, 110, 960, 7, -34, 34],
    [<div style={{...center, width: 400, height: 400, background: 'linear-gradient(135deg,#F472B6,#FDE047)', fontFamily: 'Courier New, monospace', fontWeight: 700, fontSize: 58, color: '#1D4ED8', textAlign: 'center', lineHeight: 1.1}}>brewnbean<br />COFFEE<br />2 for 1</div>, 560, 1010, -11, 28, 40],
  ];
  return (
    <AbsoluteFill style={{fontFamily, color: C.navy}}>
      <Backdrop />
      <Example />
      <div style={{...big, position: 'absolute', top: 212, left: 72, fontSize: 118}}>
        Inconsistent
        <br />
        identity
      </div>
      <AbsoluteFill style={{filter: `grayscale(${dull}) contrast(${1 - dull * 0.3})`, opacity: 1 - dull * 0.45}}>
        {items.map(([el, x, y, r, dx, dy], i) => {
          const p = pop(f, 4 + i * 5);
          return (
            <div key={i} style={{position: 'absolute', left: x + dx * d, top: y + dy * d, rotate: `${r * d + Math.sin(f / 18 + i) * 1.2 * d}deg`, scale: String(0.7 + 0.3 * p), opacity: Math.min(1, p * 1.4), filter: 'drop-shadow(0 20px 30px rgba(6,20,35,.2))'}}>
              {el}
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Education: React.FC = () => {
  const f = useCurrentFrame();
  const open = tw(f, at(2, 'it') - 4, at(2, 'it') + 16);
  const tile: React.CSSProperties = {...card, position: 'absolute', width: 456, height: 440, overflow: 'hidden'};
  const tag: React.CSSProperties = {position: 'absolute', left: 34, fontSize: 38, fontWeight: 800};
  const tiles: [string, number, number, number, React.ReactNode, React.CSSProperties][] = [
    ['Logo', 72, 460, at(2, 'it'), <div style={{...center, height: 300, gap: 18, marginTop: 88}}><span style={{fontFamily: CAP, fontSize: 66, lineHeight: 0.95, color: B.plum, marginLeft: -60}}>Brew<br />&amp; Bean</span></div>, {top: 28}],
    ['Colour', 552, 460, at(2, 'personality'), <div style={{display: 'flex', height: '100%'}}>{[B.plum, B.rose, B.gold, B.milk].map((c, i) => <div key={c} style={{flex: i ? 1 : 1.9, background: c, translate: `0px ${(1 - tw(f, at(2, 'personality') + i * 3, at(2, 'personality') + 16 + i * 3)) * 100}%`}} />)}</div>, {top: 28, color: B.milk}],
    ['Typography', 72, 928, at(2, 'values'), <div style={{fontFamily: CAP, fontSize: 210, lineHeight: 1, color: B.plum, padding: '96px 0 0 40px'}}>Aa</div>, {bottom: 28}],
    ['Messaging', 552, 928, at(2, 'experience'), <div style={{fontFamily: CAP, fontSize: 60, lineHeight: 1.05, color: B.milk, background: B.rose, height: '100%', padding: '150px 34px 0 60px'}}>Slow mornings, made well.</div>, {bottom: 28, color: B.milk}],
  ];
  return (
    <AbsoluteFill style={{fontFamily, color: C.navy}}>
      <Backdrop />
      <Example />
      <div style={{...big, position: 'absolute', top: 212, left: 72, fontSize: 112}}>
        More than
        <br />a logo
      </div>
      {tiles.map(([name, x, y, t, el, pos], i) => {
        const p = pop(f, t, 16);
        return (
          <div key={name} style={{...tile, left: x, top: y, scale: String(p), opacity: Math.min(1, p * 2), transformOrigin: `${i % 2 ? 0 : 100}% ${i > 1 ? 0 : 100}%`}}>
            {el}
            <div style={{...tag, ...pos}}>{name}</div>
          </div>
        );
      })}
      <div style={{...center, position: 'absolute', left: 540 - 140, top: 914 - 140, width: 280, height: 280, borderRadius: 280, background: B.plum, border: `12px solid ${C.ice}`, boxShadow: '0 24px 60px rgba(6,20,35,.3)', scale: String((1.75 - 0.75 * open) * pop(f, 2)), zIndex: 5}}>
        <Mark h={158} fg={B.gold} bg={B.plum} />
      </div>
      <div style={{...center, gap: 22, position: 'absolute', top: 1412, left: 0, right: 0, fontSize: 45, fontWeight: 800}}>
        {(['Recognition', 'Trust', 'Consistency'] as const).map((x, i) => {
          const p = tw(f, at(2, ['shape', 'people', 'recognise'][i]), at(2, ['shape', 'people', 'recognise'][i]) + 12);
          return (
            <React.Fragment key={x}>
              {i ? <span style={{width: 12, height: 12, borderRadius: 12, background: C.blue, opacity: p}} /> : null}
              <span style={{opacity: p, translate: `0px ${(1 - p) * 26}px`}}>{x}</span>
            </React.Fragment>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Board: React.FC = () => {
  const f = useCurrentFrame() - at(3, 'strategic');
  const p = pop(f, 12);
  const note: React.CSSProperties = {flex: 1, borderRadius: 24, padding: '30px 28px', fontSize: 40, fontWeight: 700, lineHeight: 1.15};
  return (
    <div style={{padding: 44}}>
      <div style={{position: 'relative', height: 690, borderRadius: 28, background: C.ice}}>
        <div style={{position: 'absolute', left: '50%', top: 60, bottom: 60, width: 4, background: C.grey}} />
        <div style={{position: 'absolute', top: '50%', left: 40, right: 40, height: 4, background: C.grey}} />
        {([['Slow', 380, 12], ['Quick', 374, 630], ['Everyday', 28, 286], ['Special', 696, 286]] as const).map(([t, x, y]) => <div key={t} style={{position: 'absolute', left: x, top: y, fontSize: 36, fontWeight: 700, color: C.slate}}>{t}</div>)}
        {([[190, 500], [290, 430], [130, 420], [580, 510]] as const).map(([x, y]) => <div key={x} style={{position: 'absolute', left: x, top: y, width: 42, height: 42, borderRadius: 42, background: '#B8C5D1'}} />)}
        <div style={{...center, position: 'absolute', left: 540, top: 110, width: 124, height: 124, borderRadius: 124, background: B.plum, scale: String(p)}}><Mark h={74} fg={B.gold} bg={B.plum} /></div>
      </div>
      <div style={{display: 'flex', gap: 24, marginTop: 32}}>
        <div style={{...note, background: C.grey}}>For neighbourhood regulars</div>
        <div style={{...note, background: C.blue, color: C.night}}>Promise: slow coffee, made well</div>
      </div>
    </div>
  );
};

export const Mood: React.FC = () => (
  <div style={{display: 'grid', gridTemplateColumns: '1.25fr 1fr', gridTemplateRows: '1fr 1fr 0.8fr', gap: 20, padding: 36, height: '100%', boxSizing: 'border-box'}}>
    <div style={{gridRow: 'span 2', borderRadius: 24, background: B.gold, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', overflow: 'hidden'}}><div style={{marginBottom: -90}}><Cup h={620} branded /></div></div>
    <div style={{borderRadius: 24, background: B.plum, display: 'flex', flexWrap: 'wrap', gap: 24, padding: 30, overflow: 'hidden'}}>{Array.from({length: 9}, (_, i) => <Bean key={i} s={80} fg={i % 2 ? B.gold : B.rose} bg={B.plum} />)}</div>
    <div style={{...center, borderRadius: 24, background: B.rose, fontFamily: CAP, fontSize: 84, color: B.milk}}>Warm</div>
    <div style={{gridColumn: 'span 2', borderRadius: 24, background: `repeating-linear-gradient(90deg, ${B.milk} 0 72px, ${B.gold} 72px 144px)`, ...center}}><span style={{fontFamily: CAP, fontSize: 68, color: B.milk, background: B.plum, padding: '14px 44px', borderRadius: 99}}>Unhurried</span></div>
  </div>
);

const Construction: React.FC = () => {
  const f = useCurrentFrame() - at(3, 'logo');
  const draw = (a: number) => ({pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - tw(f, a, a + 18)});
  const g = {fill: 'none', stroke: C.blue, strokeWidth: 0.7};
  return (
    <div style={{...center, height: '100%', background: B.milk}}>
      <svg width="840" height="900" viewBox="-14 -6 128 132">
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M${-10 + i * 10} -4 V124`} stroke={B.plum} strokeWidth="0.25" opacity="0.3" />)}
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M-12 ${i * 10} H112`} stroke={B.plum} strokeWidth="0.25" opacity="0.3" />)}
        <g opacity={0.25 + 0.75 * tw(f, 4, 20)}><MarkShape fg={B.plum} bg={B.milk} /></g>
        <ellipse cx="51" cy="33" rx="31" ry="25" {...g} {...draw(0)} />
        <ellipse cx="55" cy="86" rx="36" ry="28" {...g} {...draw(3)} />
        <path d="M8 -4 V124 M25 -4 V124" {...g} {...draw(0)} />
        <path d="M-12 6 H112 M-12 114 H112" {...g} {...draw(2)} />
      </svg>
    </div>
  );
};

const Visuals: React.FC = () => (
  <div style={{height: '100%', display: 'flex', flexDirection: 'column'}}>
    <div style={{display: 'flex', height: 190}}>{[B.plum, B.plum2, B.rose, B.gold, B.milk].map((c, i) => <div key={c} style={{flex: i ? 1 : 1.8, background: c}} />)}</div>
    <div style={{display: 'flex', alignItems: 'baseline', gap: 34, padding: '22px 44px 0', fontFamily: CAP, color: B.plum}}><span style={{fontSize: 170, lineHeight: 1}}>Aa</span><span style={{fontSize: 50, lineHeight: 1.15}}>ABCDEFGHIJ<br />abcdefghij 123</span></div>
    <div style={{flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 60, background: '#FBDDAE', marginTop: 24, paddingBottom: 34}}><Bag after w={330} /><Cup h={420} branded /></div>
  </div>
);

const Guidelines: React.FC = () => {
  const f = useCurrentFrame() - at(3, 'comprehensive');
  const page: React.CSSProperties = {position: 'absolute', width: 400, height: 620, borderRadius: 18, overflow: 'hidden', boxShadow: '0 24px 50px rgba(6,20,35,.28)', transformOrigin: '50% 120%', left: 268, top: 180};
  const o = tw(f, 4, 32);
  const head: React.CSSProperties = {fontFamily: CAP, fontSize: 48, color: B.plum, padding: '36px 40px 20px'};
  return (
    <div style={{position: 'relative', height: '100%', background: C.grey}}>
      <div style={{...page, background: C.white, rotate: `${-9 * o}deg`, translate: `${-135 * o}px 0px`}}><div style={head}>Colour</div>{[B.plum, B.rose, B.gold].map((c) => <div key={c} style={{height: 130, margin: '0 40px 18px', borderRadius: 14, background: c}} />)}</div>
      <div style={{...page, background: C.white, rotate: `${9 * o}deg`, translate: `${135 * o}px 0px`}}><div style={{...head, textAlign: 'right'}}>Logo use</div><div style={{...center, margin: '10px 40px', height: 200, borderRadius: 14, background: B.milk}}><Mark h={130} /></div><div style={{...center, margin: '18px 40px', height: 200, borderRadius: 14, background: B.gold}}><Mark h={130} bg={B.gold} /></div></div>
      <div style={{...page, ...center, flexDirection: 'column', gap: 40, background: B.plum, fontFamily: CAP, color: B.milk, fontSize: 58, textAlign: 'center', lineHeight: 1.05}}><Mark h={210} fg={B.gold} bg={B.plum} /><div>Brand<br />guidelines</div></div>
    </div>
  );
};

export const Solution: React.FC = () => {
  const f = useCurrentFrame();
  const stages: [string, number, React.FC][] = [
    ['Strategic positioning', at(3, 'strategic') - 4, Board],
    ['Creative direction', at(3, 'creative') - 4, Mood],
    ['Logo design', at(3, 'logo') - 4, Construction],
    ['Refined visuals', at(3, 'visuals') - 8, Visuals],
    ['Brand guidelines', at(3, 'comprehensive') - 2, Guidelines],
  ];
  const first = stages[0][1];
  const s = tw(f, first - 14, first + 10);
  const now = stages.reduce((m, x, i) => (f >= x[1] ? i : m), 0);
  return (
    <AbsoluteFill style={{fontFamily, color: C.ice, background: NIGHT}}>
      <div style={{position: 'absolute', left: 140 - 82 * s, top: 560 - 462 * s, scale: String((1 - 0.71 * s) * (0.9 + 0.1 * tw(f, 0, 24))), opacity: tw(f, 0, 14), transformOrigin: '0 0'}}><Logo w={800} /></div>
      <div style={{position: 'absolute', left: 330, top: 134, opacity: s}}>
        <div style={{fontSize: 48, fontWeight: 800}}>We help shape your brand</div>
        <div style={{fontSize: 36, fontWeight: 500, color: '#A9B8C6', marginTop: 8}}>Amit, Founder</div>
      </div>
      {f >= first ? (
        <div style={{position: 'absolute', top: 316, left: 72, right: 72, overflow: 'hidden', height: 110}}>
          <div style={{...big, fontSize: 88, lineHeight: 1.15, translate: `0px ${(1 - tw(f, stages[now][1], stages[now][1] + 12)) * 110}px`}}>{stages[now][0]}</div>
        </div>
      ) : null}
      {stages.map(([name, t, Comp], i) => {
        if (f < t) return null;
        const inn = tw(f, t, t + 16);
        const out = i < 4 ? tw(f, stages[i + 1][1], stages[i + 1][1] + 16) : 0;
        if (out >= 1) return null;
        return (
          <div key={name} style={{...card, border: 'none', color: C.navy, position: 'absolute', left: 72, top: 454, width: 936, height: 980, overflow: 'hidden', translate: `0px ${(1 - inn) * 1100 - out * 34}px`, scale: String(1 - out * 0.06), filter: `brightness(${1 - out * 0.4})`}}>
            <Comp />
          </div>
        );
      })}
      <div style={{position: 'absolute', top: 1462, left: 72, fontSize: 32, fontWeight: 700, opacity: s, padding: '10px 26px', borderRadius: 99, background: 'rgba(255,255,255,.16)'}}>Illustrative example</div>
    </AbsoluteFill>
  );
};

/** Same object, before and after: the new version wipes in from the left. */
export const Swap: React.FC<{p: number; before: React.ReactNode; after: React.ReactNode}> = ({p, before, after}) => (
  <div style={{position: 'relative'}}>
    <div style={{opacity: p >= 1 ? 0 : 1, clipPath: `inset(-60px -60px -60px ${p * 100}%)`}}>{before}</div>
    <div style={{position: 'absolute', inset: 0, clipPath: `inset(-60px ${p > 0 ? (1 - p) * 100 - (p >= 1 ? 20 : 0) : 200}% -60px -60px)`}}>{after}</div>
  </div>
);

export const Example5: React.FC = () => {
  const f = useCurrentFrame();
  const w = (word: string, d = 18) => tw(f, at(4, word) - 4, at(4, word) - 4 + d);
  const logo = w('logo');
  const pack = w('packaging');
  const shop = w('storefront', 26);
  const online = w('online');
  const now = tw(f, at(4, 'now'), at(4, 'now') + 12);
  const end = tw(f, at(4, 'same'), at(4, 'same') + 14);
  const pulse = (p: number) => 1 + 0.07 * Math.sin(Math.PI * p);
  const enter = (i: number) => pop(f, 6 + i * 4);
  return (
    <AbsoluteFill style={{fontFamily, color: C.navy}}>
      <Backdrop />
      <Example />
      <div style={{position: 'absolute', top: 206, left: 72, right: 72, height: 140, overflow: 'hidden'}}>
        <div style={{...big, fontSize: 104, lineHeight: 1.25, translate: `0px ${-end * 150}px`, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          Brew &amp; Bean
          <span style={{...center, width: 246, height: 88, borderRadius: 99, fontSize: 46, letterSpacing: 0, background: now > 0.5 ? C.blue : C.grey, color: C.night, scale: String(pulse(now))}}>{now > 0.5 ? 'After' : 'Before'}</span>
        </div>
        <div style={{...big, fontSize: 67, lineHeight: '140px', position: 'absolute', top: 0, whiteSpace: 'nowrap', translate: `0px ${(1 - end) * 150}px`}}>Same coffee. Clearer identity.</div>
      </div>
      <div style={{position: 'absolute', top: 372, left: 0}}>
        <Swap p={shop} before={<Facade after={false} />} after={<Facade after />} />
        <div style={{position: 'absolute', left: 220, top: 58, scale: String(pulse(logo))}}><Swap p={logo} before={<Sign after={false} />} after={<Sign after />} /></div>
      </div>
      <div style={{position: 'absolute', top: 1052, left: 76, scale: String(enter(0) * pulse(pack))}}><Swap p={pack} before={<Cup h={446} branded={false} />} after={<Cup h={446} branded />} /></div>
      <div style={{position: 'absolute', top: 1074, left: 420, scale: String(enter(1) * pulse(pack))}}><Swap p={pack} before={<Menu after={false} w={274} />} after={<Menu after w={274} />} /></div>
      <div style={{position: 'absolute', top: 1052, left: 746, scale: String(enter(2) * pulse(online))}}><Swap p={online} before={<Phone after={false} w={262} />} after={<Phone after w={262} />} /></div>
    </AbsoluteFill>
  );
};

export const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const r = tw(f, 4, 34);
  const c = at(5, 'build') > at(5, 'business') ? at(5, 'build') : at(5, 'business') + 14;
  const p = tw(f, c, c + 18);
  const u = pop(f, c + 14, 16);
  return (
    <AbsoluteFill style={{fontFamily, color: C.ice, background: NIGHT, alignItems: 'center'}}>
      <div style={{position: 'absolute', top: 200, clipPath: `inset(${(1 - r) * 112 - 12}% -100px -100px -100px)`, scale: String(0.94 + 0.06 * r)}}><Logo w={860} /></div>
      <div style={{...big, position: 'absolute', top: 915, fontSize: 108, textAlign: 'center', opacity: p, translate: `0px ${(1 - p) * 50}px`}}>
        Build a
        <br />
        memorable brand
      </div>
      <div style={{position: 'absolute', top: 1222, padding: '28px 54px', borderRadius: 99, background: C.blue, color: C.night, fontSize: 54, fontWeight: 800, scale: String(u)}}>www.aigrowthpilot.ca</div>
    </AbsoluteFill>
  );
};
