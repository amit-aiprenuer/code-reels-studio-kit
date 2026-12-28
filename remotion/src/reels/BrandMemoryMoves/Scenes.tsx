import React from 'react';
import {Fill} from '../../kit/lift';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {LEAD} from '../../kit/ReelFrame';
import {Backdrop, C, Cursor, FPS, card, center, fontFamily, lin, tw} from '../../kit/theme';
import {Cascade, ColourRoom, Connector, DotDraw, ExplodedLayers, FocusRing, FrameWall, GlowEdge, HalftoneBurst, HeadlinePair, MorphBox, Pill, SoftText, StrikeOut, WipeBar, glide, hop, snap, speedBlur} from '../../kit/motion';
import {B, Bag, CAP, Cup, Mark, Menu, Phone} from '../Branding/brew';
import {Logo, Mood} from '../Branding/Scenes';
import {Note, Shop} from '../BrandMemory/shared';
import voice from './voice.json';

/** Scene-local frame at which a word is spoken. */
const at = (beat: number, word: string) => {
  const b = voice.beats[beat];
  const w = b.words.find((x) => x.w.toLowerCase().startsWith(word));
  if (!w) throw new Error(`beat ${beat}: "${word}" is not in the script`);
  return Math.round(w.s * FPS) - (beat ? Math.round(b.start * FPS) - LEAD : 0);
};
const big: React.CSSProperties = {fontFamily, fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.05};
const abs = (left: number, top: number, width: number, height: number): React.CSSProperties => ({position: 'absolute', left, top, width, height});

/** One headline that is replaced on spoken words: [lead, punch, frame, punchFrame]. */
const Heads: React.FC<{items: [string, string, number, number][]; top?: number; size?: number; dark?: boolean; mark?: number}> = ({items, top = 170, size = 160, dark, mark = -1}) => {
  const f = useCurrentFrame();
  return (
    <>
      {items.map(([lead, punch, a, p], i) => {
        const end = items[i + 1]?.[2] ?? 1e6;
        if (f < a - 1 || f >= end) return null;
        return <div key={i} style={{position: 'absolute', top, width: '100%', zIndex: 5, opacity: 1 - lin(f, end - 4, end)}}><HeadlinePair lead={lead} punch={punch} at={a} punchAt={p} size={Math.min(size, Math.floor(920 / (punch.length * 0.53)))} dark={dark} mark={mark === i} /></div>;
      })}
    </>
  );
};
/** Which of the eight branding services we are on. */
const Steps: React.FC<{n: number; dark?: boolean}> = ({n, dark}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', top: 120, left: 72, right: 72, display: 'flex', gap: 12, zIndex: 6}}>
      {Array.from({length: 8}, (_, i) => (
        <div key={i} style={{flex: 1, height: 14, borderRadius: 14, overflow: 'hidden', background: dark ? 'rgba(255,255,255,.2)' : '#CBD6E0'}}>
          <div style={{height: '100%', background: C.blue, width: `${i < n - 1 ? 100 : i === n - 1 ? 100 * snap(f, 6) : 0}%`}} />
        </div>
      ))}
    </div>
  );
};

/** 1. Two shops, a morphing countdown, then the counter swallows the screen. */
export const Test: React.FC = () => {
  const f = useCurrentFrame();
  const [t3, t2, t1] = [at(0, 'three'), at(0, 'two,'), at(0, 'one')];
  const y = [470, 990];
  const slide = (i: number) => (x: number) => (1 - glide(x, i * 5 - 6)) * (i ? 1000 : -1000);
  const n = (x: string) => <div style={{...big, fontSize: 190, color: C.night}}>{x}</div>;
  return (
    <AbsoluteFill>
      <Backdrop />
      <Heads items={[['a quick', 'Memory test', -20, 2]]} top={120} size={168} mark={0} />
      {[0, 1].map((i) => (
        <div key={i} style={{position: 'absolute', left: 120, top: y[i], borderRadius: 36, overflow: 'hidden', boxShadow: '0 26px 60px rgba(6,20,35,.25)', translate: `${slide(i)(f)}px 0`, filter: speedBlur(slide(i), f, 0.1, 16)}}><Shop after={!!i} w={840} /></div>
      ))}
      {f >= at(0, 'look') ? <FocusRing r={48} until={t3 - 4} stops={[{at: at(0, 'look'), x: 120, y: y[0], w: 840, h: 498}, {at: at(0, 'two'), x: 120, y: y[1], w: 840, h: 498}]} /> : null}
      {f < t3 - 2 ? <Note top={1502} /> : null}
      {f >= t3 - 2 ? (
        <MorphBox
          style={{boxShadow: '0 24px 70px rgba(6,20,35,.45)', zIndex: 8}}
          shapes={[
            {at: t3 - 2, w: 280, h: 280, r: 140, bg: C.cyan, x: 880, y: 978},
            {at: t2 - 2, w: 330, h: 270, r: 60, bg: C.blue, x: 855, y: 978},
            {at: t1 - 2, w: 280, h: 280, r: 140, bg: C.cyan, x: 880, y: 978},
            {at: t1 + 13, w: 2300, h: 2500, r: 0, bg: C.night, x: 540, y: 978},
          ]}
        >
          {n('3')}{n('2')}{n('1')}<span />
        </MorphBox>
      ) : null}
    </AbsoluteFill>
  );
};

/** 2. Only glowing outlines are left. The eye jumps between them. */
const SHOP_LINES = ['M8 88 V24 H92 V88', 'M4 88 H96', 'M4 24 L8 12 H92 L96 24 Z', 'M16 40 H56 V72 H16 Z', 'M66 88 V40 H84 V88'];
export const Recall: React.FC = () => {
  const f = useCurrentFrame();
  const q = at(1, 'which');
  const p = at(1, 'picture');
  const box = [540, 1010].map((y) => ({x: 200, y, w: 680, h: 420}));
  return (
    <AbsoluteFill>
      <Fill bg={C.night} />
      <HalftoneBurst at={3} color={C.cyan} />
      <Heads dark size={190} top={170} items={[['now they’re', 'Gone', -8, 5], ['which one can you', 'Picture?', q, p]]} />
      {box.map((b, i) => (
        <div key={i} style={{...center, ...abs(b.x, b.y, b.w, b.h), borderRadius: 40, background: '#0C2238', opacity: lin(f, q + i * 5, q + 6 + i * 5), scale: String(0.9 + 0.1 * snap(f, q + i * 5))}}>
          <DotDraw paths={SHOP_LINES} at={q + 2 + i * 5} size={330} color={C.cyan} />
        </div>
      ))}
      {f >= q + 12 ? <FocusRing r={50} stops={[0, 1, 0, 1, 0, 1].map((k, i) => ({at: q + 12 + i * 13, ...box[k]}))} /> : null}
    </AbsoluteFill>
  );
};

/** 3. A bar wipes the outline into the shop people remember. */
export const Reveal: React.FC = () => {
  const f = useCurrentFrame();
  const th = at(2, "that's");
  const o = at(2, 'one');
  const e = tw(f, at(2, 'easier'), at(2, 'easier') + 14);
  const [st, co] = [at(2, 'street'), at(2, 'coffee')];
  const cup = (i: number) => (1 - snap(f, st - 6 + i * 4)) * 90;
  return (
    <AbsoluteFill>
      <Backdrop />
      <Heads size={176} top={130} mark={2} items={[['if it’s', 'Brew & Bean', 0, at(2, 'brew')], ['that’s', 'Branding', th, at(2, 'branding')], ['one is easier to', 'Remember', o, at(2, 'remember') - 4]]} />
      <div style={{...abs(0, 480, 1080, 640), overflow: 'hidden'}}>
        <WipeBar at={at(2, 'brew') - 3} frames={16} from={<AbsoluteFill style={{...center, background: C.night}}><DotDraw paths={SHOP_LINES} at={-30} size={560} color={C.cyan} /></AbsoluteFill>} to={<Shop after w={1080} />} />
      </div>
      <div style={{position: 'absolute', left: 110, top: 1140 + cup(0), opacity: lin(f, st - 6, st - 2) * (1 - 0.75 * e), filter: `blur(${e * 12}px)`}}><Cup h={325} branded={false} /></div>
      <div style={{position: 'absolute', left: 740, top: 1140 + cup(1), opacity: lin(f, st - 2, st + 2), scale: String(1 + 0.1 * e), transformOrigin: '50% 100%'}}><Cup h={325} branded spin={-120 * (1 - tw(f, st, st + 34))} /></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1200, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
        <Pill at={st} tone="good" size={40}>Same street</Pill>
        <Pill at={co} tone="good" size={40}>Same coffee</Pill>
      </div>
      <Note top={1482} />
    </AbsoluteFill>
  );
};

/** 4. The ring visits each item; the mismatch is struck out. */
export const Check: React.FC = () => {
  const f = useCurrentFrame();
  const no = at(3, 'if');
  const st = at(3, 'struggle');
  const apart = snap(f, no);
  const items: [string, number, React.ReactNode, number][] = [
    ['Sign', at(3, 'sign'), <div style={{...center, width: 340, height: 170, background: '#F8FAFC', border: '8px solid #7F1D1D', fontFamily: 'Times New Roman, serif', fontSize: 66, color: '#B3261E', boxSizing: 'border-box'}}>Your Shop</div>, -5],
    ['Menu', at(3, 'menu'), <div style={{height: 300, overflow: 'hidden'}}><Menu after={false} w={236} /></div>, 4],
    ['Packaging', at(3, 'packaging'), <Cup h={290} branded={false} />, 5],
    ['Social page', at(3, 'social'), <div style={{height: 300, overflow: 'hidden', padding: '0 10px'}}><Phone after={false} w={220} /></div>, -4],
  ];
  const pos = (i: number) => ({x: 72 + (i % 2) * 480, y: 500 + Math.floor(i / 2) * 470, w: 456, h: 440});
  return (
    <AbsoluteFill>
      <Backdrop />
      <Heads size={172} top={140} items={[['now check', 'Your business', 4, at(3, 'your')], ['do they look like', 'One brand?', at(3, 'look'), at(3, 'one')], ['if not, people', 'Struggle', no, st]]} />
      {items.map(([name, t, el, r], i) => {
        const p = pos(i);
        const on = f >= t;
        return (
          <div key={name} style={{...card, ...abs(p.x, p.y, p.w, p.h), overflow: 'hidden', boxSizing: 'border-box', opacity: lin(f, 2 + i * 3, 7 + i * 3), scale: String(0.85 + 0.15 * snap(f, 2 + i * 3) + 0.04 * Math.sin(Math.PI * lin(f, t, t + 9))), rotate: `${r * apart}deg`}}>
            <div style={{...center, height: 352, background: '#DCE4EC', opacity: on ? 1 : 0.35, filter: `blur(${5 * tw(f, st, st + 24)}px)`}}>{el}</div>
            <div style={{position: 'absolute', inset: 'auto 0 0', padding: '14px 28px 18px', background: C.white, fontFamily, color: C.navy, fontSize: 44, fontWeight: 800}}>{name}</div>
          </div>
        );
      })}
      {f >= items[0][1] ? <FocusRing pad={6} r={44} until={no - 3} stops={items.map(([, t], i) => ({at: t, ...pos(i)}))} /> : null}
      <div style={abs(72, 500, 936, 910)}><StrikeOut label="Hard to recognise" at={at(3, 'recognise') - 4} w={936} h={910} /></div>
    </AbsoluteFill>
  );
};

/** 5. The logo is only the first layer. */
export const Layers: React.FC = () => {
  const word = (bg: string, fg: string, t: string) => <div style={{...center, width: '100%', height: '100%', background: bg, color: fg, fontFamily: CAP, fontSize: 54, lineHeight: 1.1, textAlign: 'center', whiteSpace: 'pre-line'}}>{t}</div>;
  return (
    <AbsoluteFill>
      <Fill bg={`radial-gradient(circle at 58% 55%, #0E3357, ${C.night} 66%)`} />
      <Heads dark size={190} top={140} items={[['branding is more than', 'A logo', at(4, 'branding'), at(4, 'logo')]]} />
      <ExplodedLayers dark y={1210} w={440} h={320} gap={215} layers={[
        {label: 'Logo', at: 5, node: <div style={{...center, width: '100%', height: '100%', background: B.plum}}><Mark h={220} fg={B.gold} bg={B.plum} /></div>},
        {label: 'Personality', at: at(4, 'personality'), node: word(B.rose, C.night, 'Warm,\nunhurried')},
        {label: 'Values', at: at(4, 'values'), node: word(B.gold, B.plum, 'Made\nwell')},
        {label: 'Experience', at: at(4, 'experience'), node: word(B.milk, B.plum, 'Feels like\nmy place')},
      ]} />
      <Note dark top={1450} />
    </AbsoluteFill>
  );
};

/** 6. Out of everyone, these people, for this reason. */
export const Position: React.FC = () => {
  const f = useCurrentFrame();
  const go = at(5, 'we') - 3;
  const who = at(5, 'who');
  const why = at(5, 'why');
  const s = glide(f, go);
  const cell = (i: number) => ({x: 105 + (i % 6) * 150, y: 550 + Math.floor(i / 6) * 160});
  const ours = (i: number) => [2, 3, 8, 9].includes(i);
  return (
    <AbsoluteFill>
      <Fill bg={C.night} />
      <div style={{position: 'absolute', left: 120, top: 560, opacity: lin(f, 0, 8) * (1 - lin(f, go, go + 5)), scale: String(1 - 0.3 * s), filter: `blur(${lin(f, go, go + 5) * 10}px)`}}><Logo w={840} /></div>
      {f >= go ? (
        <>
          <Steps n={1} dark />
          <Heads dark size={166} items={[['we start with', 'Positioning', go, at(5, 'positioning')]]} />
          {Array.from({length: 24}, (_, i) => {
            const {x, y} = cell(i);
            const lit = ours(i) ? lin(f, who, who + 5) : 0;
            const dim = ours(i) ? 0 : lin(f, who, who + 6);
            return (
              <svg key={i} width="120" height="130" viewBox="0 0 24 26" fill={lit > 0.5 ? C.cyan : '#6F869C'} style={{position: 'absolute', left: x, top: y, opacity: lin(f, go + 2 + (i % 6) + Math.floor(i / 6) * 2, go + 7 + (i % 6) + Math.floor(i / 6) * 2) * (1 - 0.65 * dim), scale: String(1 + 0.12 * Math.sin(Math.PI * lit))}}><circle cx="12" cy="8" r="5.4" /><path d="M2 25 C2 17 7 15 12 15 S22 17 22 25 Z" /></svg>
            );
          })}
          {f >= who - 2 ? <FocusRing pad={10} r={44} stops={[{at: who - 2, x: 90, y: 860, w: 300, h: 300}, {at: who + 4, x: 398, y: 546, w: 284, h: 298}]} /> : null}
          <div style={{position: 'absolute', top: 1226, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24}}>
            <Pill at={at(5, 'for')} size={46}>For: local regulars</Pill>
            <Pill at={why} tone="good" size={46}>Why: slow coffee, made well</Pill>
          </div>
          <Note dark top={1482} />
        </>
      ) : null}
    </AbsoluteFill>
  );
};

/** 7. The mood board shrinks into the logo, then the logo is everywhere. */
export const LogoWall: React.FC = () => {
  const f = useCurrentFrame();
  const l = at(6, 'logo') - 3;
  const r = at(6, 'recognised') - 8;
  const tones = [[B.plum, B.gold], [B.gold, B.plum], [B.milk, B.plum], [B.rose, B.milk]];
  return (
    <AbsoluteFill>
      <Backdrop />
      <Steps n={f < l ? 2 : 3} />
      {f < r ? (
        <>
          <Heads size={166} items={[['then creative', 'Direction', 4, at(6, 'direction')], ['and your', 'Logo', at(6, 'and'), l + 3]]} />
          <MorphBox style={{boxShadow: '0 34px 80px rgba(6,20,35,.24)'}} shapes={[{at: 0, w: 860, h: 940, r: 44, bg: C.white, x: 540, y: 980}, {at: l, w: 600, h: 600, r: 120, bg: B.plum, x: 540, y: 960}]}>
            <div style={{width: 936, height: 1080, position: 'relative', flexShrink: 0, scale: '0.92'}}><Mood /></div>
            <Mark h={400} fg={B.gold} bg={B.plum} />
          </MorphBox>
        </>
      ) : (
        <FrameWall at={r} rows={6} card={(i) => <div style={{...center, width: '100%', height: '100%', borderRadius: 18, background: tones[(i * 3 + Math.floor(i / 6)) % 4][0]}}><Mark h={84} fg={tones[(i * 3 + Math.floor(i / 6)) % 4][1]} bg={tones[(i * 3 + Math.floor(i / 6)) % 4][0]} /></div>}>
          <div style={{...center, width: 430, height: 430, borderRadius: 100, background: B.plum, scale: String(0.8 + 0.2 * snap(f, r + 6)), boxShadow: '0 30px 70px rgba(58,29,63,.35)'}}><Mark h={300} fg={B.gold} bg={B.plum} /></div>
        </FrameWall>
      )}
      <Note top={f < r ? 1482 : 166} />
    </AbsoluteFill>
  );
};

/** 8. One box: colours, then fonts, then words. */
export const Identity: React.FC = () => {
  const f = useCurrentFrame();
  const [c, t, w] = [at(7, 'colours'), at(7, 'fonts') - 3, at(7, 'words') - 3];
  return (
    <AbsoluteFill>
      <Backdrop />
      <Steps n={f < w ? 4 : 5} />
      <Heads size={180} items={[['your', 'Colours', 0, c], ['your', 'Fonts', t, t + 3], ['words that', 'Sound like you', w, at(7, 'sound')]]} />
      <MorphBox style={{boxShadow: '0 34px 80px rgba(58,29,63,.26)'}} shapes={[{at: 0, w: 900, h: 760, r: 56, bg: B.milk, x: 540, y: 960}, {at: t, w: 920, h: 480, r: 56, bg: B.plum, x: 540, y: 960}, {at: w, w: 860, h: 620, r: 150, bg: B.rose, x: 540, y: 960}]}>
        <div style={{display: 'flex', width: '100%', height: '100%'}}>{[B.plum, B.rose, B.gold, B.milk].map((x, i) => <div key={x} style={{flex: 1, background: x, translate: `0 ${(1 - snap(f, c - 2 + i * 3)) * 100}%`}} />)}</div>
        <div style={{textAlign: 'center', fontFamily: CAP, color: B.gold, lineHeight: 1.1}}><div style={{fontSize: 190}}>Aa</div><div style={{fontSize: 96, whiteSpace: 'nowrap'}}>Brew &amp; Bean</div></div>
        <SoftText text="Slow mornings, made well." by="word" at={w + 4} step={5} color={C.night} from={B.milk} style={{fontFamily: CAP, fontSize: 112, lineHeight: 1.12, textAlign: 'center', width: 700}} />
      </MorphBox>
      <Note top={1450} />
    </AbsoluteFill>
  );
};

/** 9. Three rooms, one brand, with a bar sweeping between them. */
const Room: React.FC<{bg: string; floor: string; lead: string; punch: string; on: number; children: React.ReactNode}> = ({bg, floor, lead, punch, on, children}) => (
  <AbsoluteFill style={{isolation: 'isolate'}}>
    <div style={{position: 'absolute', inset: '-200px 0 0', background: bg}} />
    <div style={{position: 'absolute', inset: '1190px 0 0', background: floor}} />
    <Heads size={176} items={[[lead, punch, on - 6, on]]} />
    {children}
  </AbsoluteFill>
);
export const Touch: React.FC = () => {
  const f = useCurrentFrame();
  const [k, p, s] = [at(8, 'packaging'), at(8, 'print') - 6, at(8, 'social') - 6];
  const rise = (a: number) => (1 - snap(f, a)) * 600;
  return (
    <AbsoluteFill>
      <WipeBar at={p} color={B.plum}
        from={<Room bg="#FBDDAE" floor="#EDB56F" lead="across your" punch="Packaging" on={k}>
          <div style={{position: 'absolute', left: 70, top: 560 + rise(4)}}><Bag after w={540} /></div>
          <div style={{position: 'absolute', left: 590, top: 640 + rise(9)}}><Cup h={650} branded spin={-60 * (1 - tw(f, 8, 40))} /></div>
        </Room>}
        to={<WipeBar at={s} color={B.gold}
          from={<Room bg="#F9D3CB" floor="#E99E90" lead="your" punch="Print" on={p + 7}>
            <div style={{position: 'absolute', left: 80, top: 500 + rise(p + 5), rotate: '-4deg'}}><Menu after w={500} /></div>
            {[0, 1].map((i) => <div key={i} style={{...center, ...abs(570, 1010 - i * 330 + rise(p + 8 + i * 3), 430, 260), borderRadius: 22, rotate: `${i ? 6 : -5}deg`, background: i ? B.plum : B.milk, boxShadow: '0 22px 44px rgba(58,29,63,.32)'}}><Mark h={160} fg={i ? B.gold : B.plum} bg={i ? B.plum : B.milk} /></div>)}
          </Room>}
          to={<Room bg="#E9DDF0" floor="#C9B2D4" lead="your" punch="Social media" on={s + 7}>
            <div style={{position: 'absolute', left: 265, top: 480 + rise(s + 4)}}><Phone after w={550} /></div>
          </Room>}
        />}
      />
      <Steps n={f < s ? 6 : 7} />
      <Note top={1482} />
    </AbsoluteFill>
  );
};

/** 10. One rulebook feeds every new shop. */
export const Guide: React.FC = () => {
  const f = useCurrentFrame();
  const g = at(9, 'guidelines');
  const c = at(9, 'consistent');
  const xs = [200, 540, 880];
  return (
    <AbsoluteFill>
      <Backdrop />
      <Steps n={8} />
      <Heads size={166} items={[['your brand', 'Guidelines', 4, g]]} />
      {xs.map((x, i) => <Connector key={x} d={`M540 850 C540 1000 ${x} 910 ${x} 1050`} at={c - 14 + i * 4} />)}
      <div style={{...abs(270, 520, 540, 340), borderRadius: 30, background: B.plum, display: 'flex', alignItems: 'center', gap: 34, padding: '0 44px', boxSizing: 'border-box', boxShadow: '0 34px 70px rgba(58,29,63,.35)', translate: `0 ${(1 - glide(f, 2)) * 260}px`, opacity: lin(f, 2, 7)}}>
        <Mark h={210} fg={B.gold} bg={B.plum} />
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 26}}>
          <div style={{display: 'flex', gap: 10}}>{[B.rose, B.gold, B.milk].map((x) => <div key={x} style={{flex: 1, height: 84, borderRadius: 16, background: x}} />)}</div>
          <div style={{fontFamily: CAP, fontSize: 110, lineHeight: 1, color: B.milk}}>Aa</div>
        </div>
      </div>
      {xs.map((x, i) => {
        const a = c - 8 + i * 4;
        return <div key={x} style={{...abs(x - 150, 1050, 300, 300), borderRadius: 28, overflow: 'hidden', boxShadow: '0 20px 40px rgba(6,20,35,.22)', opacity: lin(f, a, a + 4), translate: `0 ${(1 - snap(f, a)) * 90}px`}}><div style={{position: 'absolute', left: -103}}><Shop after w={506} /></div></div>;
      })}
      <div style={{position: 'absolute', top: 1376, width: '100%', ...center}}><Pill at={at(9, 'grow') - 4} tone="good" size={42}>Same brand every time</Pill></div>
      <Note top={1490} />
    </AbsoluteFill>
  );
};

/** 11. The forgotten shop becomes the remembered one, piece by piece. */
export const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const was = at(10, 'that');
  const [sg, end] = [at(10, 'sign'), at(10, 'same')];
  const parts: [string, number, (after: boolean) => React.ReactNode][] = [
    ['Packaging', at(10, 'packaging'), (a) => <Cup h={260} branded={a} />],
    ['Menu', at(10, 'menu'), (a) => <div style={{height: 262, overflow: 'hidden'}}><Menu after={a} w={196} /></div>],
    ['Social page', at(10, 'social'), (a) => <div style={{height: 262, overflow: 'hidden'}}><Phone after={a} w={190} /></div>],
  ];
  const b = at(10, 'before');
  return (
    <AbsoluteFill>
      <Backdrop />
      <Heads size={158} top={130} mark={3} items={[['and the shop you', 'Forgot?', 6, at(10, 'forgot')], ['that was', 'Brew & Bean', was, at(10, 'brew')], ['now with a new', 'Identity', at(10, 'new'), sg], ['same coffee,', 'Clearer identity', end, at(10, 'clearer')]]} />
      <div style={{...abs(0, 460, 1080, 640), overflow: 'hidden', translate: `0 ${(1 - glide(f, b)) * 170}px`}}>
        <WipeBar at={sg - 4} frames={18} from={<Shop after={false} w={1080} />} to={<Shop after w={1080} />} />
      </div>
      <div style={{position: 'absolute', top: 1006, left: 40, zIndex: 4}}>{f < sg ? <Pill at={b} tone="bad" size={40}>Before branding</Pill> : <Pill at={sg + 8} tone="good" size={40}>After branding</Pill>}</div>
      {parts.map(([name, t, el], i) => {
        const turn = glide(f, t - 3) * 180;
        const face = (after: boolean): React.CSSProperties => ({...center, position: 'absolute', inset: 0, borderRadius: 30, overflow: 'hidden', background: after ? '#FBDDAE' : '#DCE4EC', backfaceVisibility: 'hidden', transform: after ? 'rotateY(180deg)' : undefined, alignItems: 'flex-start', paddingTop: 22, boxSizing: 'border-box'});
        return (
          <div key={name} style={{...abs(54 + i * 330, 1128, 312, 356), opacity: lin(f, b + 4 + i * 4, b + 9 + i * 4), scale: String(0.8 + 0.2 * snap(f, b + 4 + i * 4))}}>
            <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `perspective(1200px) rotateY(${turn}deg)`}}><div style={face(false)}>{el(false)}</div><div style={face(true)}>{el(true)}</div></div>
            <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: 66, ...center, borderRadius: '0 0 30px 30px', background: f >= t ? C.cyan : C.white, fontFamily, fontSize: 38, fontWeight: 800, color: C.night}}>{name}</div>
          </div>
        );
      })}
      <HalftoneBurst at={at(10, 'clearer')} y={780} />
      <Note top={1496} />
    </AbsoluteFill>
  );
};

/** 12. Quiet line, then the invitation. */
export const Ending: React.FC = () => {
  const f = useCurrentFrame();
  const b = at(11, 'business') + 13;
  const c = at(11, 'comment');
  const k = at(11, 'brand,');
  const post = k + 24;
  const typed = 'BRAND'.slice(0, Math.max(0, Math.floor((f - k) / 3) + 1));
  const url = snap(f, post + 12);
  return (
    <ColourRoom stops={[{at: 0, color: C.slate}, {at: b, color: C.night}]}>
      {f < b ? <div style={{position: 'absolute', left: 130, top: 640}}><Cascade size={104} until={b - 5} words={[{t: 'Don’t just', at: 4}, {t: 'build a', at: at(11, 'build')}, {t: 'business', at: at(11, 'business'), heart: true}]} /></div> : null}
      {f >= b ? (
        <>
          <div style={{position: 'absolute', top: 120, left: 230, opacity: lin(f, b, b + 6), translate: `0 ${(1 - glide(f, b)) * -80}px`}}><Logo w={620} /></div>
          <Heads dark size={176} top={620} items={[['build a brand people', 'Remember', b, at(11, 'remember')]]} />
        </>
      ) : null}
      {f >= c - 6 ? (
        <div style={{position: 'absolute', left: 100, top: 1020, width: 880, opacity: lin(f, c - 6, c), scale: String(0.85 + 0.15 * snap(f, c - 6))}}>
          <GlowEdge r={84}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 160, padding: '0 26px 0 60px', background: C.ice}}>
              <span style={{...big, fontSize: f < k ? 56 : 76, color: f < k ? C.slate : C.night}}>{f < k ? 'Add a comment' : typed}</span>
              <span style={{...center, height: 108, padding: '0 46px', borderRadius: 60, background: f >= post + 6 ? C.cyan : C.blue, fontFamily, fontSize: 46, fontWeight: 800, color: C.night, scale: String(1 - 0.1 * Math.sin(Math.PI * lin(f, post, post + 10)))}}>{f >= post + 6 ? 'Posted' : 'Post'}</span>
            </div>
          </GlowEdge>
        </div>
      ) : null}
      <div style={{position: 'absolute', top: 1262, width: '100%', textAlign: 'center', fontFamily, fontSize: 60, fontWeight: 800, color: C.cyan, opacity: lin(f, post + 12, post + 17), translate: `0 ${(1 - url) * 40}px`}}>www.aigrowthpilot.ca</div>
      {f > c && f < post + 40 ? <Cursor x={hop(f, [[0, 1040], [c + 6, 880]], glide)} y={hop(f, [[0, 1700], [c + 6, 1120]], glide)} press={lin(f, post, post + 14)} /> : null}
    </ColourRoom>
  );
};
