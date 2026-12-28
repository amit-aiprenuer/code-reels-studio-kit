import React from 'react';
import {Fill} from '../../kit/lift';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Backdrop, C, Cursor, card, center, fontFamily, lin, pop, tw} from '../../kit/theme';
import {B, Cup, LOB, Mark, Menu, Phone} from '../Branding/brew';
import {Logo} from '../Branding/Scenes';
import {NIGHT, Note, Shop, at, big, path, press} from './shared';

export const Flash: React.FC = () => {
  const f = useCurrentFrame();
  const t = [at(0, 'three'), at(0, 'two,'), at(0, 'one')];
  const n = f < t[1] ? 0 : f < t[2] ? 1 : 2;
  const ring = lin(f, t[n], (t[n + 1] ?? t[2] + 22));
  const shut = tw(f, t[2] + 14, t[2] + 26);
  const zoom = 1 + 0.035 * lin(f, 0, t[2] + 20);
  const shop = (i: number): React.CSSProperties => {
    const p = tw(f, i * 5 - 8, 16 + i * 5);
    return {position: 'absolute', left: 72, top: i ? 930 : 352, borderRadius: 36, overflow: 'hidden', boxShadow: '0 26px 60px rgba(6,20,35,.25)', translate: `${(1 - p) * (i ? 900 : -900)}px 0px`, scale: String(zoom)};
  };
  return (
    <AbsoluteFill style={{fontFamily, color: C.night}}>
      <Backdrop />
      <Note top={112} />
      <div style={{...big, position: 'absolute', top: 188, left: 72, fontSize: 142}}>Memory test</div>
      <div style={shop(0)}><Shop after={false} w={936} /></div>
      <div style={shop(1)}><Shop after w={936} /></div>
      {f >= t[0] - 2 ? (
        <div style={{...center, position: 'absolute', left: 800, top: 918 - 125, width: 250, height: 250, borderRadius: 250, background: C.night, color: C.ice, boxShadow: '0 20px 60px rgba(6,20,35,.45)', scale: String(pop(f, t[0] - 2))}}>
          <svg width="250" height="250" viewBox="0 0 250 250" style={{position: 'absolute', rotate: '-90deg'}}>
            <circle cx="125" cy="125" r="108" fill="none" stroke={C.cyan} strokeWidth="14" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={ring} />
          </svg>
          <div style={{...big, fontSize: 150, scale: String(0.6 + 0.4 * pop(f, t[n]))}}>{3 - n}</div>
        </div>
      ) : null}
      {/* shutter: the shops are really gone */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 960 * shut, background: NIGHT}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 962 * shut, background: NIGHT}} />
    </AbsoluteFill>
  );
};

export const Recall: React.FC = () => {
  const f = useCurrentFrame();
  const q = at(1, 'which');
  const up = tw(f, q - 12, q + 2);
  const ask = tw(f, q - 2, q + 12);
  const think = at(1, 'picture') + 14;
  const x = path(f, [[q, 900], [q + 24, 560], [think + 16, 560], [think + 34, 610]]);
  const y = path(f, [[q, 1500], [q + 24, 780], [think, 800], [think + 26, 1190], [think + 34, 1180]]);
  const hover = y > 960 ? 1 : 0;
  return (
    <AbsoluteFill style={{fontFamily, color: C.ice}}>
      <Fill bg={NIGHT} />
      <div style={{...big, position: 'absolute', left: 72, top: 700 - 545 * up, fontSize: 300, scale: String((1 - 0.52 * up) * (0.85 + 0.15 * pop(f, 5))), transformOrigin: '0 0'}}>Gone.</div>
      <div style={{...big, position: 'absolute', left: 72, top: 318, fontSize: 92, opacity: ask, translate: `0px ${(1 - ask) * 60}px`}}>Which one can<br />you still picture?</div>
      {[0, 1].map((i) => {
        const p = pop(f, q + 6 + i * 6, 16);
        const on = f > q + 24 && hover === i;
        return (
          <div key={i} style={{position: 'absolute', left: 72, top: 590 + i * 420, width: 932, height: 384, borderRadius: 36, border: `6px ${on ? 'solid' : 'dashed'} ${on ? C.cyan : '#3B5168'}`, background: on ? 'rgba(0,255,255,.07)' : 'transparent', scale: String(0.9 + 0.1 * p), opacity: Math.min(1, p)}}>
            <svg width="920" height="372" viewBox="0 0 920 372" fill="none" stroke={on ? C.cyan : '#3B5168'} strokeWidth="6" strokeLinejoin="round">
              <path d="M150 330 V60 H770 V330 M120 330 H800 M130 140 H790 M130 140 V178 M790 140 V178" />
              <path d="M200 200 H480 V300 H200 Z M560 330 V200 H690 V330" />
            </svg>
            <div style={{...center, ...big, position: 'absolute', inset: 0, fontSize: 170, color: on ? C.cyan : '#6F869C', scale: String(1 + (on ? 0.05 * Math.sin(f / 4) : 0))}}><span style={{background: NIGHT, borderRadius: 140, width: 210, height: 210, ...center}}>?</span></div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1440, width: 936, height: 16, borderRadius: 16, background: 'rgba(255,255,255,.14)', opacity: up}}>
        <div style={{height: '100%', borderRadius: 16, background: C.cyan, width: `${100 * (1 - lin(f, think - 10, think + 54))}%`}} />
      </div>
      {f > q ? <Cursor x={x} y={y} press={press(f, think + 40)} /> : null}
    </AbsoluteFill>
  );
};

export const Reveal: React.FC = () => {
  const f = useCurrentFrame();
  const s = at(2, 'same');
  const street = tw(f, s, s + 12);
  const coffee = tw(f, at(2, 'coffee'), at(2, 'coffee') + 12);
  const e = tw(f, at(2, 'easier'), at(2, 'easier') + 24);
  const g = tw(f, 0, 30);
  const one = tw(f, at(2, 'one') - 4, at(2, 'one') + 10);
  const chip = (p: number): React.CSSProperties => ({...center, padding: '20px 0', width: 340, borderRadius: 99, background: C.night, color: C.ice, fontSize: 44, fontWeight: 800, scale: String(p), opacity: p * (1 - 0.0 * e)});
  return (
    <AbsoluteFill style={{fontFamily, color: C.night}}>
      <Backdrop />
      <Note top={112} />
      <div style={{position: 'absolute', top: 186, left: 72, height: 230, right: 0, overflow: 'hidden'}}>
        <div style={{...big, fontSize: 112, translate: `0px ${-one * 250}px`}}>That’s branding<br />at work</div>
        <div style={{...big, fontSize: 112, position: 'absolute', top: 0, translate: `0px ${(1 - one) * 250}px`}}>Easier to<br />remember</div>
      </div>
      <div style={{position: 'absolute', top: 440, left: 0, scale: String(1.25 - 0.25 * g), transformOrigin: '50% 60%'}}><Shop after w={1080} /></div>
      <div style={{position: 'absolute', top: 1136, left: 72, opacity: tw(f, s - 6, s + 6) * (1 - 0.82 * e), filter: `blur(${e * 14}px) grayscale(1)`}}><Cup h={376} branded={false} /></div>
      <div style={{position: 'absolute', top: 1136, left: 740, scale: String(pop(f, 10, 16) * (1 + 0.08 * e)), transformOrigin: '50% 100%'}}><Cup h={376} branded spin={-150 * (1 - tw(f, 10, 50))} /></div>
      <div style={{position: 'absolute', top: 1190, left: 370, display: 'flex', flexDirection: 'column', gap: 28}}>
        <div style={chip(street)}>Same street</div>
        <div style={chip(coffee)}>Same coffee</div>
      </div>
    </AbsoluteFill>
  );
};

export const SelfCheck: React.FC = () => {
  const f = useCurrentFrame();
  const q = at(3, 'look');
  const no = at(3, 'if');
  const st = at(3, 'struggle');
  const ask = tw(f, q - 2, q + 12);
  const apart = tw(f, no, no + 22);
  const dim = lin(f, st, st + 40);
  const items: [string, number, React.ReactNode, number, number][] = [
    ['Sign', at(3, 'sign'), <div style={{...center, width: 340, height: 170, background: '#F8FAFC', border: '8px solid #7F1D1D', fontFamily: LOB, fontSize: 66, color: '#B3261E'}}>Your Shop</div>, -7, -10],
    ['Menu', at(3, 'menu'), <div style={{height: 300, overflow: 'hidden'}}><Menu after={false} w={236} /></div>, 6, 12],
    ['Packaging', at(3, 'packaging'), <Cup h={290} branded={false} />, 8, -12],
    ['Social page', at(3, 'social'), <div style={{height: 300, overflow: 'hidden', padding: '0 10px'}}><Phone after={false} w={220} /></div>, -6, 12],
  ];
  const cx = path(f, [[4, 900], [items[0][1], 380], [items[1][1], 860], [items[2][1], 380], [items[3][1], 860], [q + 8, 800], [no - 4, 800], [no + 8, 790]]);
  const cy = path(f, [[4, 1500], [items[0][1], 690], [items[1][1], 690], [items[2][1], 1130], [items[3][1], 1130], [q + 8, 1390], [no + 8, 1400]]);
  const hit = no + 10;
  return (
    <AbsoluteFill style={{fontFamily, color: C.night}}>
      <Backdrop />
      <div style={{position: 'absolute', top: 128, left: 72, right: 0, height: 250, overflow: 'hidden'}}>
        <div style={{...big, fontSize: 118, translate: `0px ${-ask * 260}px`}}>Check your<br />business</div>
        <div style={{...big, fontSize: 118, position: 'absolute', top: 0, translate: `0px ${(1 - ask) * 260}px`}}>Do they look<br />like one brand?</div>
      </div>
      {items.map(([name, t, el, r, dx], i) => {
        const p = pop(f, 6 + i * 4, 16);
        const on = f >= t;
        return (
          <div key={name} style={{...card, position: 'absolute', left: 72 + (i % 2) * 480 + dx * apart, top: 410 + Math.floor(i / 2) * 440, width: 456, height: 416, overflow: 'hidden', borderColor: f > hit ? C.red : on ? C.blue : C.grey, borderWidth: 6, scale: String(p * (1 + 0.04 * Math.sin(Math.PI * press(f, t)))), rotate: `${r * 0.6 * apart}deg`, boxSizing: 'border-box'}}>
            <div style={{...center, height: 330, background: '#DCE4EC', filter: `grayscale(${dim}) blur(${dim * 7}px)`, opacity: on ? 1 : 0.28}}>{el}</div>
            <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, padding: '14px 28px 18px', background: C.white, fontSize: 44, fontWeight: 800}}>{name}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', top: 1318, left: 72, right: 72, display: 'flex', gap: 24, opacity: ask, translate: `0px ${(1 - ask) * 80}px`}}>
        {['Yes', 'Not yet'].map((x, i) => {
          const sel = i === 1 && f >= hit;
          return <div key={x} style={{...center, flex: 1, height: 132, borderRadius: 99, fontSize: 56, fontWeight: 800, border: `6px solid ${sel ? C.blue : C.navy}`, background: sel ? C.blue : C.white, color: C.night, boxSizing: 'border-box', scale: String(i ? 1 - 0.06 * Math.sin(Math.PI * press(f, hit)) : 1)}}>{x}</div>;
        })}
      </div>
      <Cursor x={cx} y={cy} press={press(f, hit)} />
    </AbsoluteFill>
  );
};

export const Iceberg: React.FC = () => {
  const f = useCurrentFrame();
  const words: [string, number, number][] = [['Personality', at(4, 'personality'), 1190], ['Values', at(4, 'values'), 1420], ['Experience', at(4, 'experience'), 1650]];
  const dive = tw(f, at(4, "it's") - 12, at(4, "it's") + 40);
  const bob = Math.sin(f / 22) * 8;
  return (
    <AbsoluteFill style={{fontFamily, color: C.night, clipPath: 'inset(-200px 0 -200px 0)'}}>
      <Fill bg={'#BFE6FF'} />
      <div style={{position: 'absolute', left: 0, top: -520 * dive, width: 1080, height: 2500}}>
        <div style={{position: 'absolute', inset: '-200px 0 0', background: `linear-gradient(${C.ice} 200px, #BFE6FF 1160px)`}} />
        <div style={{...big, position: 'absolute', top: 150, left: 72, fontSize: 128, translate: `0px ${(1 - tw(f, 2, 20)) * 60}px`}}>More than<br />a logo</div>
        <div style={{position: 'absolute', top: 960, left: 0, right: 0, bottom: 0, background: `linear-gradient(#0099FF, #0B4C86 420px, ${NIGHT} 1150px)`}} />
        <svg width="1080" height="2500" viewBox="0 0 1080 2500" style={{position: 'absolute', top: bob}}>
          <path d="M360 965 L430 720 L505 660 L560 500 L640 610 L700 690 L742 965 Z" fill="#fff" />
          <path d="M560 500 L640 610 L700 690 L742 965 L610 965 L590 700 Z" fill={C.grey} />
          <path d="M130 965 H950 L1010 1230 L1000 1560 L880 1790 L580 1990 L230 1800 L85 1560 L70 1220 Z" fill="#DDF2FF" opacity="0.94" />
          <path d="M950 965 L1010 1230 L1000 1560 L880 1790 L580 1990 L760 1560 L820 1180 L790 965 Z" fill="#A9DBFA" opacity="0.7" />
        </svg>
        <div style={{position: 'absolute', left: 468, top: 742 + bob, scale: String(pop(f, 6)), transformOrigin: '50% 50%'}}><Mark h={180} fg={B.plum} bg="#fff" /></div>
        <div style={{position: 'absolute', left: 780, top: 780, fontSize: 56, fontWeight: 800, opacity: tw(f, at(4, 'logo') - 6, at(4, 'logo') + 6)}}>Logo</div>
        <svg width="1080" height="60" viewBox="0 0 1080 60" style={{position: 'absolute', top: 935}}><path d={`M0 30 ${Array.from({length: 9}, (_, i) => `q30 ${i % 2 ? 16 : -16} 60 0 t60 0`).join(' ')}`} stroke="#fff" strokeWidth="8" fill="none" opacity="0.8" /></svg>
        {words.map(([x, t, y]) => {
          const p = tw(f, t - 3, t + 13);
          return <div key={x} style={{...big, position: 'absolute', top: y - 70 + bob, left: 0, width: 1080, textAlign: 'center', fontSize: 124, color: C.night, opacity: p, translate: `0px ${(1 - p) * 90}px`}}>{x}</div>;
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 460, background: `linear-gradient(transparent, ${NIGHT} 55%)`}} />
    </AbsoluteFill>
  );
};

export const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const r = tw(f, 2, 28);
  const b = at(11, 'build') > at(11, 'business') ? at(11, 'build') : at(11, 'business') + 14;
  const p = tw(f, b, b + 16);
  const c = at(11, 'comment');
  const k = at(11, 'brand,');
  const box = pop(f, c - 6, 16);
  const typed = 'BRAND'.slice(0, Math.max(0, Math.floor((f - k) / 3) + 1));
  const send = k + 26;
  const url = pop(f, send + 14, 16);
  return (
    <AbsoluteFill style={{fontFamily, color: C.ice, alignItems: 'center'}}>
      <Fill bg={NIGHT} />
      <div style={{position: 'absolute', top: 120, opacity: r, scale: String(0.94 + 0.06 * r)}}><Logo w={690} /></div>
      <div style={{...big, position: 'absolute', top: 676, fontSize: 110, textAlign: 'center', opacity: p, translate: `0px ${(1 - p) * 50}px`}}>Build a brand<br />people remember</div>
      <div style={{...big, position: 'absolute', top: 676, fontSize: 110, textAlign: 'center', color: '#8FA3B5', opacity: tw(f, 6, 18) * (1 - tw(f, b - 6, b + 2))}}>Don’t just build<br />a business</div>
      <div style={{position: 'absolute', top: 990, width: 800, scale: String(box), opacity: Math.min(1, box)}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 148, padding: '0 22px 0 52px', borderRadius: 99, background: C.ice, color: C.night, fontSize: 66, fontWeight: 900}}>
          {f < k ? <span style={{color: C.slate, fontWeight: 700, fontSize: 48}}>Add a comment</span> : <span>{typed}<span style={{color: C.blue, opacity: f < send && Math.floor(f / 8) % 2 ? 0 : f < send ? 1 : 0}}>|</span></span>}
          <span style={{...center, width: 108, height: 108, borderRadius: 99, background: C.blue, scale: String(1 - 0.15 * Math.sin(Math.PI * press(f, send)))}}>
            <svg width="54" height="54" viewBox="0 0 54 54"><path d="M27 46 V10 M11 25 L27 9 L43 25" stroke={C.night} strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </div>
      </div>
      <div style={{position: 'absolute', top: 1210, fontSize: 60, fontWeight: 800, color: C.cyan, opacity: Math.min(1, url), translate: `0px ${(1 - url) * 30}px`}}>www.aigrowthpilot.ca</div>
      {f > c && f < send + 26 ? <Cursor x={path(f, [[c, 1000], [send - 2, 880]])} y={path(f, [[c, 1500], [send - 2, 1070]])} press={press(f, send)} /> : null}
    </AbsoluteFill>
  );
};
