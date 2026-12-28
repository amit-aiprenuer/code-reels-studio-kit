import React from 'react';
import {Fill} from '../../kit/lift';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Backdrop, C, Cursor, card, center, fontFamily, lin, pop, tw} from '../../kit/theme';
import {B, Bag, Bean, CAP, Cup, Facade, LOB, Mark, MarkShape, Menu, Phone, Sign} from '../Branding/brew';
import {Logo, Mood, Swap} from '../Branding/Scenes';
import {KitHead, NIGHT, Note, Shop, at, big, path, press} from './shared';

export const Positioning: React.FC = () => {
  const f = useCurrentFrame();
  const go = at(5, 'we') - 4;
  const s = tw(f, go, go + 16);
  const drag = at(5, 'positioning');
  const who = at(5, 'who');
  const why = at(5, 'why');
  const x = path(f, [[drag, 300], [drag + 24, 655]]);
  const y = path(f, [[drag, 500], [drag + 24, 170]]);
  const note = (t: number): React.CSSProperties => {
    const p = pop(f, t, 16);
    return {flex: 1, height: 236, borderRadius: 32, padding: '30px 34px', boxSizing: 'border-box', fontSize: 50, fontWeight: 800, lineHeight: 1.08, scale: String(p), opacity: Math.min(1, p)};
  };
  return (
    <AbsoluteFill style={{fontFamily, color: C.ice}}>
      <Fill bg={NIGHT} />
      <div style={{position: 'absolute', left: 120, top: 560 - 200 * s, opacity: tw(f, 0, 10) * (1 - s), scale: String(1 - 0.2 * s)}}><Logo w={840} /></div>
      {f >= go ? (
        <>
          <KitHead n={1} title="Positioning" dark from={go + 2} />
          <div style={{...card, border: 'none', color: C.navy, position: 'absolute', left: 72, top: 336, width: 936, height: 800, translate: `0px ${(1 - s) * 900}px`, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: '50%', top: 80, bottom: 80, width: 5, background: C.grey}} />
            <div style={{position: 'absolute', top: '50%', left: 200, right: 200, height: 5, background: C.grey}} />
            {([['Slow', 420, 16], ['Quick', 408, 734], ['Everyday', 30, 374], ['Special', 768, 374]] as const).map(([t, l, tp]) => <div key={t} style={{position: 'absolute', left: l, top: tp, fontSize: 40, fontWeight: 800, color: C.slate}}>{t}</div>)}
            {([[210, 560], [330, 620], [180, 470], [390, 500], [560, 600]] as const).map(([l, t]) => <div key={l} style={{position: 'absolute', left: l, top: t, width: 58, height: 58, borderRadius: 58, background: '#B8C5D1'}} />)}
            <div style={{...center, position: 'absolute', left: 588, top: 100, width: 270, height: 270, borderRadius: 270, border: `6px dashed ${C.blue}`, boxSizing: 'border-box', opacity: tw(f, drag + 14, drag + 28), rotate: `${f}deg`}} />
            <div style={{...center, position: 'absolute', left: x, top: y, width: 136, height: 136, borderRadius: 136, background: B.plum, boxShadow: '0 18px 36px rgba(6,20,35,.35)'}}><Mark h={82} fg={B.gold} bg={B.plum} /></div>
            <Cursor x={x + 88} y={y + 88} press={press(f, drag + 24)} />
          </div>
          <div style={{position: 'absolute', top: 1164, left: 72, right: 72, display: 'flex', gap: 24, opacity: s}}>{[0, 1].map((i) => <div key={i} style={{flex: 1, height: 236, borderRadius: 32, border: '5px dashed #3B5168', boxSizing: 'border-box'}} />)}</div>
          <div style={{position: 'absolute', top: 1164, left: 72, right: 72, display: 'flex', gap: 24}}>
            <div style={{...note(who), background: C.ice, color: C.night}}><div style={{fontSize: 34, color: C.slate, marginBottom: 12}}>Who it’s for</div>Local regulars</div>
            <div style={{...note(why), background: C.blue, color: C.night}}><div style={{fontSize: 34, marginBottom: 12}}>Why choose it</div>Slow coffee, made well</div>
          </div>
          <Note dark top={1436} />
        </>
      ) : null}
    </AbsoluteFill>
  );
};

export const LogoDesign: React.FC = () => {
  const f = useCurrentFrame();
  const t = at(6, 'logo') - 4;
  const s = tw(f, t, t + 16);
  const rec = at(6, 'recognised');
  const fill = tw(f, at(6, 'designed'), at(6, 'designed') + 16);
  const draw = (a: number) => ({pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - tw(f, t + a, t + a + 22)});
  const g = {fill: 'none', stroke: C.blue, strokeWidth: 0.9, opacity: 1 - 0.75 * tw(f, rec, rec + 14)};
  return (
    <AbsoluteFill style={{fontFamily, color: C.navy}}>
      <Backdrop />
      {f < t ? <KitHead n={2} title="Creative direction" /> : <KitHead n={3} title="Logo design" from={t} />}
      <div style={{...card, position: 'absolute', left: 72, top: 336, width: 936, height: 1080, overflow: 'hidden', scale: String((0.9 + 0.1 * tw(f, 2, 18)) * (1 - 0.06 * s))}}><Mood /></div>
      <div style={{...card, position: 'absolute', left: 72, top: 336, width: 936, height: 1080, overflow: 'hidden', background: B.milk, translate: `0px ${(1 - s) * 1620}px`}}>
        <svg width="936" height="1080" viewBox={`-32 ${-33 + 25 * tw(f, rec - 10, rec + 8)} 160 184.6`}>
          {Array.from({length: 22}, (_, i) => <path key={i} d={`M${-32 + i * 10} -48 V190 M-32 ${-48 + i * 10} H128`} stroke={B.plum} strokeWidth="0.25" opacity="0.28" />)}
          <g opacity={0.12 + 0.88 * fill}><MarkShape fg={B.plum} bg={B.milk} /></g>
          <ellipse cx="51" cy="33" rx="31" ry="25" {...g} {...draw(4)} />
          <ellipse cx="55" cy="86" rx="36" ry="28" {...g} {...draw(8)} />
          <path d="M8 -48 V190 M25 -48 V190 M-32 6 H128 M-32 114 H128" {...g} {...draw(2)} />
        </svg>
        <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: 300, display: 'flex'}}>
          {([[B.plum, B.gold], [B.gold, B.plum], ['#FFFFFF', '#061423'], ['#061423', '#FFFFFF']] as const).map(([bg, fg], i) => (
            <div key={i} style={{...center, flex: 1, background: bg, translate: `0px ${(1 - pop(f, rec - 6 + i * 3, 17)) * 320}px`}}><Mark h={[180, 140, 100, 64][i]} fg={fg} bg={bg} /></div>
          ))}
        </div>
      </div>
      <Note top={1440} />
    </AbsoluteFill>
  );
};

export const ToneAndType: React.FC = () => {
  const f = useCurrentFrame();
  const [c, t, w] = [at(7, 'colours'), at(7, 'fonts'), at(7, 'words')];
  const panel = (i: number): React.CSSProperties => ({...card, position: 'absolute', left: 72, width: 936, height: 344, top: 336 + i * 368, overflow: 'hidden', scale: String(0.92 + 0.08 * pop(f, 2 + i * 4, 18)), opacity: tw(f, i * 4, 10 + i * 4)});
  const drab = ['#9CA3AF', '#84CC16', '#1D4ED8', '#F472B6'];
  const fonts = ['Times New Roman, serif', 'Courier New, monospace', LOB, CAP];
  const fi = f < t ? 0 : Math.min(3, Math.floor((f - t) / 5));
  const k = tw(f, w + 4, w + 30);
  const label: React.CSSProperties = {position: 'absolute', left: 36, top: 24, fontSize: 38, fontWeight: 800};
  return (
    <AbsoluteFill style={{fontFamily, color: C.navy}}>
      <Backdrop />
      {f < w ? <KitHead n={4} title="Colours and fonts" /> : <KitHead n={5} title="Brand voice" from={w} />}
      <div style={panel(0)}>
        <div style={{display: 'flex', height: '100%'}}>
          {[B.plum, B.rose, B.gold, B.milk].map((x, i) => {
            const p = tw(f, c + i * 3, c + 12 + i * 3);
            return <div key={x} style={{flex: 1 + (i ? 0 : 0.8 * p), background: `linear-gradient(0deg, ${x} ${p * 100}%, ${drab[i]} ${p * 100}%)`}} />;
          })}
        </div>
        <div style={{...label, color: '#fff', padding: '6px 20px', borderRadius: 99, background: 'rgba(6,20,35,.55)', left: 24, top: 22}}>Colours</div>
      </div>
      <div style={panel(1)}>
        <div style={label}>Fonts</div>
        <div style={{...center, height: '100%', paddingTop: 40, boxSizing: 'border-box', fontFamily: fonts[fi], fontSize: 122, color: fi === 3 ? B.plum : C.slate, whiteSpace: 'nowrap', scale: String(fi === 3 ? 0.9 + 0.1 * pop(f, t + 15) : 0.9)}}>Brew &amp; Bean</div>
      </div>
      <div style={{...panel(2), background: k > 0.5 ? B.rose : C.white}}>
        <div style={{...label, left: 36, right: 36, display: 'flex', alignItems: 'center', gap: 26, color: k > 0.5 ? C.night : C.navy}}>
          Formal
          <div style={{flex: 1, height: 16, borderRadius: 16, background: 'rgba(6,20,35,.22)', position: 'relative'}}><div style={{position: 'absolute', left: `calc(${8 + k * 84}% - 30px)`, top: -22, width: 60, height: 60, borderRadius: 60, background: C.night}} /></div>
          Warm
        </div>
        <div style={{position: 'absolute', left: 36, right: 36, top: 128, fontFamily: k > 0.5 ? CAP : 'Times New Roman, serif', fontSize: k > 0.5 ? 88 : 64, lineHeight: 1.05, color: k > 0.5 ? C.night : C.slate}}>{k > 0.5 ? <>Slow mornings,<br />made well.</> : <>We are a provider of<br />coffee beverages.</>}</div>
        {f > t ? <Cursor x={path(f, [[t, 700], [w + 2, 280], [w + 28, 690]])} y={path(f, [[t, 420], [w + 2, 56], [w + 28, 56]])} press={press(f, w)} /> : null}
      </div>
      <Note top={1444} />
    </AbsoluteFill>
  );
};

export const Touchpoints: React.FC = () => {
  const f = useCurrentFrame();
  const [p, s] = [at(8, 'print') - 7, at(8, 'social') - 6];
  const pan = -1080 * tw(f, p, p + 20) - 1080 * tw(f, s, s + 20);
  const act: React.CSSProperties = {position: 'absolute', top: 0, width: 1080, height: 1920};
  const drift = Math.sin(f / 20) * 6;
  const post = (i: number): React.CSSProperties => ({...center, width: 296, height: 296, borderRadius: 28, overflow: 'hidden', boxShadow: '0 20px 44px rgba(58,29,63,.25)', scale: String(pop(f, s + 6 + i * 3, 15))});
  return (
    <AbsoluteFill style={{fontFamily, color: C.navy, clipPath: 'inset(-200px 0 -200px 0)'}}>
      <Fill bg={'#FBDDAE'} />
      <div style={{position: 'absolute', left: pan, top: 0, width: 3240, height: 1920}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 1190, bottom: 0, background: '#EDB56F'}} />
        <div style={{...act, left: 0}}>
          <div style={{position: 'absolute', left: 70, top: 520 + (1 - pop(f, 2, 15)) * 500}}><Bag after w={560} /></div>
          <div style={{position: 'absolute', left: 580, top: 610 + (1 - pop(f, 7, 15)) * 500}}><Cup h={680} branded spin={-60 * (1 - tw(f, 6, 40))} /></div>
        </div>
        <div style={{...act, left: 1080}}>
          <div style={{position: 'absolute', left: 80, top: 440, rotate: '-4deg'}}><Menu after w={500} /></div>
          {[0, 1].map((i) => (
            <div key={i} style={{...center, position: 'absolute', left: 560 + i * 30, top: 1210 - i * 190 + (1 - pop(f, p + 6 + i * 4, 15)) * 500, width: 430, height: 250, borderRadius: 20, rotate: `${i ? 7 : -5}deg`, background: i ? B.plum : B.milk, boxShadow: '0 22px 44px rgba(58,29,63,.32)', gap: 20, fontFamily: CAP, fontSize: 48, lineHeight: 1, color: B.plum}}>{i ? <Mark h={150} fg={B.gold} bg={B.plum} /> : <><Mark h={104} /><span>Brew<br />&amp; Bean</span></>}</div>
          ))}
          <div style={{...center, flexDirection: 'column', gap: 26, position: 'absolute', left: 650, top: 440, width: 330, height: 460, borderRadius: 20, background: B.rose, rotate: '3deg', boxShadow: '0 22px 44px rgba(58,29,63,.28)', fontFamily: CAP, fontSize: 52, lineHeight: 1.05, color: C.night, textAlign: 'center'}}><Bean s={120} fg={B.plum} bg={B.rose} />Slow<br />mornings</div>
        </div>
        <div style={{...act, left: 2160}}>
          <div style={{position: 'absolute', left: 72, top: 430 + drift}}><Phone after w={570} /></div>
          <div style={{position: 'absolute', left: 704, top: 440, display: 'flex', flexDirection: 'column', gap: 34}}>
            <div style={{...post(0), background: B.plum}}><Mark h={180} fg={B.gold} bg={B.plum} /></div>
            <div style={{...post(1), background: B.gold}}><Cup h={250} branded /></div>
            <div style={{...post(2), background: B.rose, fontFamily: CAP, fontSize: 58, lineHeight: 1.05, color: C.night, textAlign: 'center'}}>Made<br />well.</div>
          </div>
        </div>
      </div>
      {f < p ? <KitHead n={6} title="Packaging" /> : f < s ? <KitHead n={6} title="Print" from={p} /> : <KitHead n={7} title="Social media" from={s} />}
      <Note top={1444} />
    </AbsoluteFill>
  );
};

export const Guidelines: React.FC = () => {
  const f = useCurrentFrame();
  const open = tw(f, at(9, 'guidelines') - 4, at(9, 'guidelines') + 22);
  const grow = at(9, 'consistent');
  const page: React.CSSProperties = {position: 'absolute', left: 540, top: 0, width: 430, height: 620, boxSizing: 'border-box', background: C.white, overflow: 'hidden', borderRadius: '0 20px 20px 0'};
  const cap: React.CSSProperties = {fontFamily: CAP, fontSize: 50, color: B.plum};
  return (
    <AbsoluteFill style={{fontFamily, color: C.navy}}>
      <Backdrop />
      <KitHead n={8} title="Brand guidelines" />
      <div style={{position: 'absolute', left: -215 * (1 - open), top: 350 + 230 * (1 - tw(f, grow - 10, grow + 8)), width: 1080, height: 620, perspective: 2200, filter: 'drop-shadow(0 30px 40px rgba(6,20,35,.25))'}}>
        <div style={{...page, padding: 38}}>
          <div style={cap}>Logo use</div>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginTop: 28}}>
            {([[B.milk, B.plum], [B.plum, B.gold], [B.gold, B.plum], [B.rose, B.milk]] as const).map(([bg, fg]) => <div key={bg} style={{...center, height: 210, borderRadius: 16, background: bg}}><Mark h={130} fg={fg} bg={bg} /></div>)}
          </div>
        </div>
        <div style={{position: 'absolute', left: 540, top: 0, width: 430, height: 620, transformStyle: 'preserve-3d', transformOrigin: '0 50%', transform: `rotateY(${-180 * open}deg)`}}>
          <div style={{...page, ...center, left: 0, flexDirection: 'column', gap: 40, background: B.plum, backfaceVisibility: 'hidden', fontFamily: CAP, fontSize: 60, lineHeight: 1.05, color: B.milk, textAlign: 'center'}}><Mark h={210} fg={B.gold} bg={B.plum} /><div>Brand<br />guidelines</div></div>
          <div style={{...page, left: 0, padding: 38, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', borderRadius: '20px 0 0 20px'}}>
            <div style={cap}>Colour</div>
            <div style={{display: 'flex', gap: 14, margin: '24px 0 34px'}}>{[B.plum, B.rose, B.gold, B.milk].map((x) => <div key={x} style={{flex: 1, height: 170, borderRadius: 16, background: x}} />)}</div>
            <div style={cap}>Type</div>
            <div style={{fontFamily: CAP, fontSize: 150, lineHeight: 1.1, color: B.plum}}>Aa</div>
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', top: 1040, left: 72, display: 'flex', gap: 24}}>
        {[0, 1, 2].map((i) => {
          const p = pop(f, grow + i * 8, 15);
          return <div key={i} style={{borderRadius: 24, overflow: 'hidden', scale: String(p), opacity: Math.min(1, p), boxShadow: '0 18px 36px rgba(6,20,35,.22)'}}><div style={{width: 296, height: 330, overflow: 'hidden', position: 'relative'}}><div style={{position: 'absolute', left: -130, top: 0}}><Shop after w={557} /></div></div></div>;
        })}
      </div>
      <div style={{position: 'absolute', top: 1392, left: 72, right: 72, textAlign: 'center', fontSize: 52, fontWeight: 800, opacity: tw(f, grow + 14, grow + 26)}}>Every new shop, same brand</div>
      <Note top={1470} />
    </AbsoluteFill>
  );
};

export const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const was = at(10, 'that');
  const [sg, pk, mn, so, end] = [at(10, 'sign'), at(10, 'packaging'), at(10, 'menu'), at(10, 'social'), at(10, 'same')];
  const w = (t: number, d = 18) => tw(f, t - 3, t - 3 + d);
  const [sign, pack, menu, social, done] = [w(sg, 26), w(pk), w(mn), w(so), w(end)];
  const now = tw(f, sg + 5, sg + 19);
  const settle = tw(f, at(10, 'before'), at(10, 'before') + 26);
  const up = tw(f, was - 3, was + 12);
  const handle = f > sg - 14 && sign < 1;
  const low = (i: number) => pop(f, at(10, 'before') + 6 + i * 4, 16);
  const pulse = (p: number) => 1 + 0.08 * Math.sin(Math.PI * p);
  const line = (p: number): React.CSSProperties => ({...big, position: 'absolute', top: 0, left: 0, fontSize: 112, whiteSpace: 'nowrap', translate: `0px ${p}px`});
  return (
    <AbsoluteFill style={{fontFamily, color: C.navy}}>
      <Backdrop />
      <Note top={112} />
      <div style={{position: 'absolute', top: 186, left: 72, right: 0, height: 250, overflow: 'hidden'}}>
        <div style={line(-up * 260)}>The shop<br />you forgot?</div>
        <div style={line((1 - up) * 260 - now * 260)}>It’s Brew &amp; Bean,<br />before branding</div>
        <div style={line((1 - now) * 260 - done * 260)}>Brew &amp; Bean,<br />after branding</div>
        <div style={line((1 - done) * 260)}>Same coffee,<br />clearer identity</div>
      </div>
      <div style={{position: 'absolute', top: 440 + 200 * (1 - settle), left: 0, width: 1080, height: 640, scale: String(1 + 0.12 * (1 - settle)), filter: `saturate(${0.35 + 0.65 * settle})`}}>
        <Swap p={sign} before={<Facade after={false} />} after={<Facade after />} />
        <div style={{position: 'absolute', left: 220, top: 58, clipPath: `inset(-20px -20px -20px ${Math.max(-3, ((sign * 1080 - 220) / 640) * 100)}%)`}}><Sign after={false} /></div>
        <div style={{position: 'absolute', left: 220, top: 58, clipPath: `inset(-40px ${Math.min(103, 100 - ((sign * 1080 - 220) / 640) * 100)}% -40px -40px)`}}><Sign after /></div>
        {handle ? (
          <div style={{position: 'absolute', left: Math.max(8, sign * 1080) - 6, top: 0, width: 12, height: 640, background: C.white, boxShadow: '0 0 24px rgba(6,20,35,.5)'}}>
            <div style={{...center, position: 'absolute', left: -44, top: 270, width: 100, height: 100, borderRadius: 100, background: C.white, boxShadow: '0 10px 26px rgba(6,20,35,.35)', fontSize: 50, fontWeight: 900}}>
              <svg width="60" height="40" viewBox="0 0 60 40"><path d="M20 6 L6 20 L20 34 M40 6 L54 20 L40 34" stroke={C.blue} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
          </div>
        ) : null}
      </div>
      <div style={{position: 'absolute', top: 1112, left: 76, scale: String(low(0) * pulse(pack))}}><Swap p={pack} before={<Cup h={400} branded={false} />} after={<Cup h={400} branded />} /></div>
      <div style={{position: 'absolute', top: 1106, left: 420, scale: String(low(1) * pulse(menu))}}><Swap p={menu} before={<Menu after={false} w={262} />} after={<Menu after w={262} />} /></div>
      <div style={{position: 'absolute', top: 1092, left: 762, scale: String(low(2) * pulse(social))}}><Swap p={social} before={<Phone after={false} w={240} />} after={<Phone after w={240} />} /></div>
    </AbsoluteFill>
  );
};
