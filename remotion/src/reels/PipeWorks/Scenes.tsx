import React from 'react';
import {Full} from '../../kit/lift';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, card, center, fontFamily, lin, tw} from '../../kit/theme';
import {Odometer, Pill, glide, hop, snap, speedBlur} from '../../kit/motion';
import {CommentBox, Heads, Note, abs, mix, wordTimer} from '../../kit/service';
import {Logo} from '../Branding/Scenes';
import {Face, ICE, INDIGO, Item, LIME, Park, RUST, SAND, STEEL, TEAL, Tap, World, Wrench} from './works';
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
  phone: 'M20 12 L38 10 L46 34 L34 42 C40 56 48 64 60 70 L68 58 L90 66 L88 84 C80 94 60 90 40 70 C18 48 10 26 20 12 Z', form: 'M18 8 H82 V92 H18 Z M32 30 H68 M32 50 H68 M32 70 H52', chat: 'M12 16 H88 V68 H48 L26 88 V68 H12 Z', gear: 'M50 32 A18 18 0 1 1 49.9 32 M50 8 V22 M50 78 V92 M8 50 H22 M78 50 H92 M20 20 L30 30 M70 70 L80 80 M80 20 L70 30 M30 70 L20 80',
  sort: 'M50 10 V40 M50 40 L18 64 V88 M50 40 L82 64 V88', pen: 'M14 86 L20 62 L68 14 L86 32 L38 80 Z M58 24 L76 42', person: 'M50 14 A18 18 0 1 1 49.9 14 M16 90 C16 56 84 56 84 90', send: 'M8 48 L92 10 L62 90 L46 58 Z M46 58 L92 10', log: 'M14 14 H86 V86 H14 Z M14 38 H86 M14 62 H86 M38 38 V86', cal: 'M12 22 H88 V88 H12 Z M12 42 H88 M32 10 V28 M68 10 V28', copy: 'M30 30 H88 V90 H30 Z M12 70 V10 H70', links: 'M24 24 H44 V44 H24 Z M58 58 H78 V78 H58 Z M44 34 H68 V58', again: 'M82 50 A32 32 0 1 1 70 26 M72 6 V28 H50', bell: 'M20 74 H80 C70 64 72 40 68 32 C62 16 38 16 32 32 C28 40 30 64 20 74 Z M42 86 H58', spark: 'M50 8 L60 40 L92 50 L60 60 L50 92 L40 60 L8 50 L40 40 Z', mail: 'M8 22 H92 V80 H8 Z M8 24 L50 56 L92 24',
};
const Icon: React.FC<{d: keyof typeof IC; s: number; c?: string; w?: number}> = ({d, s, c = C.navy, w = 8}) => <svg width={s} height={s} viewBox="0 0 100 100" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={{flexShrink: 0, overflow: 'visible'}}><path d={IC[d]} /></svg>;
const Pipe: React.FC<{d: string; on: number; c?: string}> = ({d, on, c = TEAL}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#fff" strokeWidth="40" /><path d={d} stroke="#C3D0DB" strokeWidth="26" />{on > 0 ? <path d={d} stroke={c} strokeWidth="26" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - on} /> : null}</g>;
const Bub: React.FC<{a: number; me?: boolean; s?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({a, me, s = 42, children, style}) => { const f = useCurrentFrame(); return f < a ? null : <div style={{...txt(s, 750), alignSelf: me ? 'flex-end' : 'flex-start', maxWidth: '88%', boxSizing: 'border-box', background: me ? '#CFE8FF' : '#fff', padding: `${s * 0.45}px ${s * 0.7}px`, borderRadius: me ? `${s}px ${s}px ${s * 0.25}px ${s}px` : `${s}px ${s}px ${s}px ${s * 0.25}px`, boxShadow: '0 8px 22px rgba(20,40,70,.13)', scale: String(snap(f, a)), transformOrigin: me ? '100% 100%' : '0 100%', ...style}}>{children}</div>; };

/** 1. SCRIPT scene 1: work comes in, the system turns it into tasks while the team is out. */
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const [re, cu, ke, mo, ev, bu] = [at(0, 'respond'), at(0, 'customers'), at(0, 'keep'), at(0, 'moving'), at(0, 'even'), at(0, 'busy')];
  const IN: [string, keyof typeof IC, string][] = [['Missed call', 'phone', '#FFE3D2'], ['Web form', 'form', ICE], ['Message', 'chat', '#E3F1CB']];
  const OUT = ['Call back', 'Job logged', 'Visit set'];
  const p = tw(f, re - 8, cu + 6), q = tw(f, ke, mo + 6);
  return (
    <AbsoluteFill>
      <World i={0} />
      <Heads dark out top={118} size={155} mark={3} items={[['what if your business', 'Could respond', -40, -30], ['and keep', 'Tasks moving', ke, mo], ['even when', 'Your team', ev, at(0, 'team')], ['is', 'Busy?', at(0, 'is'), bu]]} />
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>{[0, 1, 2].map((i) => <g key={i}><Pipe d={`M${210 + i * 330} 640 V760 Q${210 + i * 330} 800 540 800`} on={p} c={RUST} /><Pipe d={`M540 960 Q${210 + i * 330} 960 ${210 + i * 330} 1010 V1080`} on={q} /></g>)}</svg>
      {IN.map(([t, ic, c], i) => <div key={t} style={{...card, ...center, flexDirection: 'column', gap: 12, position: 'absolute', left: 60 + i * 330, top: 450 + Math.sin(f / 12 + i * 2) * 8, width: 300, height: 210, borderRadius: 44, background: c, boxSizing: 'border-box', scale: String(snap(f, -34 + i * 5)), rotate: `${Math.sin(f / 3 + i) * (i === 0 && f < re ? 3 : 0)}deg`}}><Icon d={ic} s={84} /><span style={txt(42, 900)}>{t}</span></div>)}
      <div style={{...center, position: 'absolute', left: 390, top: 730, width: 300, height: 300, borderRadius: 300, background: INDIGO, border: `12px solid ${f >= re ? C.cyan : '#fff'}`, boxSizing: 'border-box', boxShadow: `0 0 ${60 + 40 * p}px rgba(0,220,255,${0.2 + 0.5 * p})`, scale: String(snap(f, -26))}}><div style={{rotate: `${f * (1 + 2 * p)}deg`, display: 'flex'}}><Icon d="gear" s={150} c="#fff" /></div></div>
      {OUT.map((t, i) => { const a = mo - 6 + i * 6; return <div key={t} style={{...card, ...center, gap: 14, position: 'absolute', left: 60 + i * 330, top: 1080, width: 300, height: 120, borderRadius: 38, boxSizing: 'border-box', opacity: 0.25 + 0.75 * lin(f, a, a + 5), scale: String(f >= a ? 0.9 + 0.1 * snap(f, a) : 0.9)}}>{f >= a ? <><Tick size={50} on={snap(f, a)} /><span style={{...txt(38, 900), whiteSpace: 'nowrap'}}>{t}</span></> : null}</div>; })}
      {f >= ev - 4 ? <div style={{position: 'absolute', left: 190, top: 1230, width: 700, height: 200, borderRadius: 60, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, scale: String(snap(f, ev - 4))}}><Face who="gus" size={160} ring={RUST} /><Face who="dev" size={160} ring={RUST} /><span style={txt(54, 900)}>Out on a job</span></div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 2. A leak, a call, and nobody free. */
export const Missed: React.FC = () => {
  const f = useCurrentFrame();
  const [le, ta, ca, ev, jo, ph, ri, st] = [at(1, 'leaking'), at(1, 'tap'), at(1, 'call'), at(1, 'everyone'), at(1, 'job'), at(1, 'phone'), at(1, 'rings'), at(1, 'stops')];
  const ring = f >= ca && f < st;
  return (
    <AbsoluteFill>
      <World i={1} />
      <Heads dark out top={118} size={155} mark={4} items={[['a tenant has a', 'Leaking tap', 0, le], ['', 'They call', at(1, 'they'), ca], ['but everyone is', 'On a job', ev - 6, jo], ['the phone', 'Rings', ph, ri], ['and', 'Stops', at(1, 'and'), st]]} />
      <Rise a={-6} box={[60, 440, 470, 560]} style={{borderRadius: 54, background: ICE, overflow: 'hidden', border: '6px solid #fff'}}><div style={{position: 'absolute', left: 20, top: 30, scale: String(1 + 0.06 * Math.sin(Math.PI * lin(f, le, ta + 6)))}}><Item size={420}><Tap /></Item></div><div style={{position: 'absolute', left: 60, right: 60, bottom: 44, height: 44, borderRadius: 60, background: '#5FB4EA', scale: `${0.4 + 0.6 * lin(f, 0, st)} 1`}} /></Rise>
      <div style={{position: 'absolute', left: 120, top: 1050 + Math.sin(f / 13) * 7}}><Face who="sol" size={340} ring={f >= st ? C.red : '#fff'} mood={mix(0.4, -0.9, lin(f, le, st))} /></div>
      <Rise a={-2} box={[560, 440, 460, 990]} from={[260, 0]} style={{borderRadius: 70, border: '16px solid #0C1220', background: f >= st ? '#3A1C24' : INDIGO, textAlign: 'center', paddingTop: 60, rotate: ring ? `${Math.sin(f * 1.6) * 3}deg` : undefined}}><div style={{...center}}><Park size={150} /></div><div style={{...txt(46, 900, '#fff'), marginTop: 28}}>Parkside office</div><div style={{...txt(42, 700, '#C9D3EE'), marginTop: 10}}>{f >= st ? 'Missed call' : f >= ca ? 'Sol is calling' : 'Quiet'}</div>
        <div style={{...center, position: 'relative', height: 300, marginTop: 20}}>{ring ? [0, 1].map((i) => { const p = ((f - ca) / 24 + i / 2) % 1; return <span key={i} style={{position: 'absolute', width: 150 + p * 170, height: 150 + p * 170, borderRadius: 400, border: `8px solid ${LIME}`, opacity: 1 - p}} />; }) : null}<span style={{...center, width: 170, height: 170, borderRadius: 170, background: f >= st ? C.red : f >= ca ? '#58B368' : '#5E6A98'}}><Icon d="phone" s={92} c="#fff" /></span></div>
        {f >= st ? <div style={{...center, marginTop: 6}}><Pill at={st} tone="bad" size={50}>No answer</Pill></div> : null}</Rise>
      {f >= ev - 4 && f < ph + 6 ? <div style={{...center, gap: 20, position: 'absolute', left: 580, top: 1130, width: 420, height: 220, borderRadius: 54, background: '#fff', scale: String(snap(f, ev - 4)), opacity: 1 - lin(f, ph, ph + 6), zIndex: 4}}><Face who="gus" size={170} ring={RUST} /><Face who="dev" size={170} ring={RUST} /></div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 3. SCRIPT scene 2: three leaks fill a bucket of lost time. */
export const Leaks: React.FC = () => {
  const f = useCurrentFrame();
  const [ma, rp, di, co, ti, sl] = [at(2, 'follow'), at(2, 'data'), at(2, 'disconnected'), at(2, 'consume'), at(2, 'time'), at(2, 'slow')];
  const R: [string, string, number, keyof typeof IC][] = [['Manual', 'follow-ups', ma, 'phone'], ['Repeated', 'data entry', rp, 'copy'], ['Disconnected', 'systems', di, 'links']];
  const fill = 0.08 + 0.92 * (lin(f, ma, rp) * 0.3 + lin(f, rp, di) * 0.3 + lin(f, di, sl) * 0.4);
  return (
    <AbsoluteFill>
      <World i={2} />
      <Heads dark out top={118} size={150} mark={3} items={[['manual', 'Follow-ups', 0, ma], ['repeated', 'Data entry', at(2, 'repeated'), rp], ['disconnected', 'Systems', di - 3, at(2, 'systems')], ['they take', 'Time', co, ti], ['and customers', 'Wait', sl, at(2, 'customer')]]} />
      {R.map(([a, b, t, ic], i) => { const on = f >= t; return <Rise key={a} a={-4 + i * 4} box={[60, 440 + i * 337, 590, 316]} from={[-260, 0]} style={{borderRadius: 50, background: on ? '#3A1C24' : '#fff', border: `6px solid ${on ? C.red : '#fff'}`, display: 'flex', alignItems: 'center', gap: 32, padding: '0 36px', rotate: on ? `${Math.sin((f - t) * 1.3) * 4 * Math.exp(-(f - t) / 7)}deg` : undefined}}><Icon d={ic} s={126} c={on ? '#FF9C8F' : C.navy} /><div><div style={txt(a.length > 9 ? 50 : 58, 900, on ? '#FFD9D3' : C.navy)}>{a}</div><div style={txt(46, 700, on ? '#F2B0A6' : C.slate)}>{b}</div></div>{on ? <span style={{position: 'absolute', right: 22, top: 20}}><Tick size={72} bad on={snap(f, t)} /></span> : null}
        {on ? [0, 1, 2].map((k) => { const p = ((f - t) / 22 + k / 3) % 1; return <span key={k} style={{position: 'absolute', left: 580 + p * 130, top: 150 + p * p * 190, width: 24, height: 24, borderRadius: 24, background: '#5FB4EA', opacity: 1 - p * 0.7}} />; }) : null}</Rise>; })}
      <div style={{position: 'absolute', left: 700, top: 740, width: 320, height: 690, borderRadius: '30px 30px 80px 80px', border: '12px solid #C9D3E4', borderTop: 0, boxSizing: 'border-box', overflow: 'hidden', background: 'rgba(20,30,56,.85)'}}><div style={{position: 'absolute', left: -60, right: -60, bottom: 0, height: `${fill * 86}%`, background: '#3FA7E8'}}><div style={{position: 'absolute', left: -20 + Math.sin(f / 8) * 20, top: -22, width: 520, height: 44, borderRadius: '50%', background: '#7CC6F2'}} /></div><div style={{position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', ...txt(62, 900, '#fff'), scale: String(f >= ti ? 1 + 0.14 * Math.sin(Math.PI * lin(f, ti, ti + 12)) : 1)}}>Lost<br />time</div></div>
      {f >= sl ? <div style={{position: 'absolute', left: 745, top: 480 + Math.sin(f / 12) * 6, scale: String(snap(f, sl))}}><Face who="sol" size={230} ring={C.red} mood={-0.8} /></div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 4. The same name, carried by hand through three windows. */
export const Copy: React.FC = () => {
  const f = useCurrentFrame();
  const [co, na, pa, sh, ty, ca, me, st, an] = [at(3, 'copy'), at(3, 'name'), at(3, 'paste'), at(3, 'sheet'), at(3, 'type'), at(3, 'calendar'), at(3, 'message'), at(3, 'still'), at(3, 'answer')];
  const y = hop(f, [[co, 610], [pa - 2, 900], [ty - 2, 1170]], glide);
  const W: [string, keyof typeof IC, string, number][] = [['Inbox', 'mail', ICE, 0], ['Sheet', 'log', '#E3F1CB', sh], ['Calendar', 'cal', '#FFE3D2', ca]];
  return (
    <AbsoluteFill>
      <World i={3} />
      <Heads dark out top={118} size={155} mark={3} items={[['', 'Copy', 0, na], ['', 'Paste', pa - 3, pa], ['', 'Type it again', ty - 3, at(3, 'again')], ['one message still has', 'No answer', me - 4, at(3, 'no')]]} />
      {W.map(([t, ic, c, a], i) => <Rise key={t} a={-6 + i * 4} box={[60 + i * 30, 440 + i * 285, 900, 270]} style={{borderRadius: 44, overflow: 'hidden', opacity: lin(f, -6 + i * 4, 2 + i * 4) * (f >= me ? 0.55 : 1)}}><div style={{height: 88, background: c, display: 'flex', alignItems: 'center', gap: 18, padding: '0 30px', ...txt(44, 900)}}><Icon d={ic} s={50} />{t}</div><div style={{padding: '30px 34px', display: 'flex', alignItems: 'center', gap: 24}}><div style={{height: 100, borderRadius: 24, border: `5px ${f >= a ? 'solid' : 'dashed'} ${f >= a ? '#9FB4C6' : '#C6D0D9'}`, flex: 1, display: 'flex', alignItems: 'center', padding: '0 30px', ...txt(46, 850)}}>{f >= a ? (i === 2 ? 'Sol, leaking tap'.slice(0, Math.max(0, Math.floor((f - ty) * 0.8))) : 'Sol, leaking tap') : ''}</div></div></Rise>)}
      {f < me ? <div style={{position: 'absolute', left: 560, top: y, zIndex: 5, display: 'flex', alignItems: 'center', rotate: '-3deg', scale: String(snap(f, 4))}}><div style={{...txt(44, 900, '#fff'), background: RUST, borderRadius: 22, padding: '18px 28px', boxShadow: '0 18px 40px rgba(0,0,0,.35)'}}>Sol, leaking tap</div><svg width="90" height="90" viewBox="0 0 100 100" style={{marginLeft: -40, marginTop: 70}}><path d="M20 10 L20 74 L36 60 L48 90 L62 84 L50 56 L72 54 Z" fill={C.navy} stroke="#fff" strokeWidth="7" /></svg></div> : null}
      {f >= me - 2 ? <div style={{...card, ...abs(90, 660, 900, 420), borderRadius: 60, border: `9px solid ${C.red}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 40, padding: '0 50px', scale: String(snap(f, me - 2)), rotate: `${Math.sin(f / 10)}deg`, zIndex: 6}}><Face who="sol" size={250} ring={C.red} mood={-0.8} /><div><div style={txt(56, 900)}>Hello? Any news?</div><div style={{marginTop: 26}}>{f >= an ? <Pill at={an} tone="bad" size={50}>No answer</Pill> : <span style={txt(44, 800, '#5B6B7B')}>{f >= st ? 'Waiting since 9:00' : 'New message'}</span>}</div></div></div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 5. SCRIPT scene 3: workflows and AI join; a person holds the lever. */
export const Join: React.FC = () => {
  const f = useCurrentFrame();
  const [au, wf, ar, il, ha, ro, pe, co, de] = [at(4, 'automation'), at(4, 'workflows'), at(4, 'artificial'), at(4, 'intelligence'), at(4, 'handle'), at(4, 'routine'), at(4, 'people'), at(4, 'control'), at(4, 'decisions')];
  const k = tw(f, il - 2, ha);
  const S = ['Save details', 'Set a task', 'Draft a reply'];
  const lever = tw(f, co - 4, co + 8);
  return (
    <AbsoluteFill>
      <World i={4} />
      <Heads out top={118} size={150} mark={4} items={[['', 'AI automation', 0, au], ['connected', 'Workflows', at(4, 'connected'), wf], ['plus', 'AI', ar - 3, ar], ['for', 'Routine steps', ha, ro], ['people stay in', 'Control', pe, co]]} />
      {([['Workflows', 'links', TEAL, wf, 0], ['AI', 'spark', INDIGO, ar, 1]] as [string, keyof typeof IC, string, number, number][]).map(([t, ic, c, a, i]) => <div key={t} style={{...center, flexDirection: 'column', gap: 14, position: 'absolute', left: mix(i ? 590 : 50, i ? 540 : 100, k), top: 450, width: 440, height: 330, background: c, borderRadius: i ? '40px 160px 160px 40px' : '160px 40px 40px 160px', opacity: lin(f, -6 + i * 5, 2 + i * 5), filter: f >= a - 4 ? undefined : 'saturate(.35) brightness(1.35)', scale: String(1 + 0.06 * Math.sin(Math.PI * lin(f, a - 4, a + 9))), boxShadow: k > 0.9 ? '0 0 80px rgba(0,200,230,.5)' : '0 24px 50px rgba(40,40,70,.25)'}}><Icon d={ic} s={130} c="#fff" /><span style={txt(56, 900, '#fff')}>{t}</span></div>)}
      {k > 0.8 ? <div style={{position: 'absolute', left: 490, top: 565}}><Tick size={100} on={snap(f, ha - 3)} /></div> : null}
      {S.map((t, i) => { const a = ro - 4 + i * 6, on = f >= a; return <Rise key={t} a={4 + i * 4} box={[60 + i * 325, 820, 310, 200]} style={{...card, ...center, flexDirection: 'column', gap: 14, borderRadius: 42, border: `7px solid ${on ? C.cyan : '#fff'}`}}>{on ? <Tick size={68} on={snap(f, a)} /> : <span style={{width: 68, height: 68, borderRadius: 68, background: '#E3E9EE'}} />}<span style={txt(40, 900, on ? C.navy : '#8C9BA8')}>{t}</span></Rise>; })}
      <Rise a={12} box={[60, 1060, 960, 370]} style={{borderRadius: 60, display: 'flex', alignItems: 'center', gap: 44, padding: '0 50px', background: f >= pe - 4 ? '#FFF3DC' : '#fff', border: `8px solid ${f >= co ? RUST : '#fff'}`}}><Face who="mia" size={260} ring={RUST} mood={f >= pe ? 1.3 : 0.7} /><div style={{flex: 1}}><div style={txt(60, 900)}>{f >= de ? 'You decide' : 'You stay in charge'}</div><div style={{...txt(42, 700, C.slate), marginTop: 8}}>Prices, promises, problems</div></div><svg width="150" height="260" viewBox="0 0 150 260"><rect x="35" y="60" width="80" height="170" rx="40" fill="#D5DEE6" /><path d={`M75 170 L75 ${mix(210, 70, lever)}`} stroke={INDIGO} strokeWidth="20" strokeLinecap="round" /><circle cx="75" cy={mix(210, 62, lever)} r="36" fill={RUST} /></svg></Rise>
      <Note />
    </AbsoluteFill>
  );
};

/** 6. Six stations; a capsule stops for a person's approval. */
export const Steps: React.FC = () => {
  const f = useCurrentFrame();
  const [me, so, wr, pe, ap, go, sa, lo] = [at(5, 'message'), at(5, 'sort'), at(5, 'writes'), at(5, 'person'), at(5, 'approves'), at(5, 'goes'), at(5, 'saved'), at(5, 'log')];
  const N: [string, string, keyof typeof IC, string, number][] = [['Message in', 'Leaking tap', 'chat', ICE, me], ['Rules', 'Repair job', 'sort', '#E3F1CB', so], ['AI draft', 'A reply is ready', 'spark', '#E2E0F7', wr], ['Approve', 'A person checks', 'person', '#FFE3D2', ap], ['Send', 'Reply goes out', 'send', '#D5F0EC', go], ['Log', 'All saved', 'log', SAND, lo]];
  const pos = (i: number): [number, number] => { const r = Math.floor(i / 2), c = r % 2 ? 1 - (i % 2) : i % 2; return [60 + c * 500, 440 + r * 337]; };
  const seg = [so - 8, wr - 8, pe - 6, go - 8, sa - 4];
  const cap = seg.reduce((s, a) => s + tw(f, a, a + 9), 0);
  const i0 = Math.min(4, Math.floor(cap)), q = cap - i0, A = pos(i0), B = pos(Math.min(5, i0 + 1));
  return (
    <AbsoluteFill>
      <World i={5} />
      <Heads out top={118} size={155} mark={5} items={[['a message', 'Comes in', 0, at(5, 'comes')], ['rules', 'Sort it', at(5, 'rules'), so], ['AI writes', 'A draft', wr - 4, at(5, 'draft')], ['a person', 'Approves', pe - 2, ap], ['then it', 'Goes out', at(5, 'then'), go], ['and it is', 'Saved', at(5, "it's"), sa]]} />
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>{seg.map((a, i) => { const [x, y] = pos(i), [u, v] = pos(i + 1); return <Pipe key={i} d={`M${x + 230} ${y + 155} L${u + 230} ${v + 155}`} on={tw(f, a, a + 9)} />; })}</svg>
      {N.map(([t, d, ic, c, a], i) => { const [x, y] = pos(i), on = f >= a - 2, hum = i === 3, wait = hum && f >= pe - 2 && f < ap; return <Rise key={t} a={-6 + i * 3} box={[x, y, 460, 310]} style={{...card, ...center, flexDirection: 'column', gap: 8, borderRadius: 50, background: on || wait ? c : '#fff', border: `8px solid ${hum && (on || wait) ? RUST : on ? '#fff' : '#EEF2F5'}`, scale: String(1 + 0.05 * Math.sin(Math.PI * lin(f, a - 2, a + 10)))}}>{hum ? <Face who="mia" size={130} ring={RUST} mood={on ? 1.4 : 0.6} /> : <Icon d={ic} s={104} c={on ? C.navy : '#9FACB7'} />}<div style={txt(52, 900, on || wait ? C.navy : '#8C9BA8')}>{t}</div><div style={txt(38, 700, on || wait ? '#41566A' : '#9FACB7')}>{d}</div>{on ? <span style={{position: 'absolute', right: 18, top: 18}}><Tick size={64} on={snap(f, a - 2)} /></span> : null}</Rise>; })}
      {f >= me ? <div style={{position: 'absolute', left: mix(A[0], B[0], q) + 20, top: mix(A[1], B[1], q) + 22, zIndex: 5}}><div style={{...center, width: 92, height: 72, borderRadius: 22, background: RUST, border: '6px solid #fff', boxShadow: '0 12px 26px rgba(60,40,30,.35)', scale: String(1 + 0.05 * Math.sin(f / 4))}}><Icon d="mail" s={46} c="#fff" w={10} /></div></div> : null}
      <Note />
    </AbsoluteFill>
  );
};

/** 7. The one outside fact, with a person in the middle of the loop. */
export const Loop: React.FC = () => {
  const f = useCurrentFrame();
  const [pe, ch, st, n7, le, hu, lo, ev] = [at(6, 'people'), at(6, 'charge'), at(6, 'study'), at(6, '76'), at(6, 'leaders'), at(6, 'human'), at(6, 'loop'), at(6, 'every')];
  const ring = 0.76 * tw(f, n7 - 2, n7 + 24);
  const R = 262, L = 2 * Math.PI * R;
  return (
    <AbsoluteFill>
      <World i={6} />
      <Heads out top={118} size={155} mark={2} items={[['keep people', 'In charge', 0, ch], ['in an AWS study', '76% of leaders', st - 8, le], ['kept a human', 'In the loop', hu - 6, lo]]} />
      <Rise a={-4} box={[60, 440, 960, 990]} style={{borderRadius: 60}}>
        <svg width="944" height="640" style={{position: 'absolute', left: 8, top: 24}} viewBox="0 0 944 640"><g transform="translate(472 320)"><circle r={R} fill="none" stroke="#E3E9EE" strokeWidth="46" /><circle r={R} fill="none" stroke={C.cyan} strokeWidth="46" strokeLinecap="round" strokeDasharray={`${L * ring} ${L}`} transform="rotate(-90)" opacity={ring > 0 ? 1 : 0} />
          {[0, 1, 2].map((i) => { const a = f / 34 + (i * Math.PI * 2) / 3; return <g key={i} transform={`translate(${Math.cos(a) * R} ${Math.sin(a) * R})`}><circle r="46" fill={[INDIGO, TEAL, RUST][i]} stroke="#fff" strokeWidth="8" /><g transform="translate(-24 -24) scale(.48)" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"><path d={IC[(['chat', 'spark', 'send'] as const)[i]]} /></g></g>; })}</g></svg>
        <div style={{position: 'absolute', left: 472 - 160, top: 344 - 160, scale: String(1 + 0.08 * Math.sin(Math.PI * lin(f, hu, hu + 14)))}}><Face who="mia" size={336} ring={RUST} mood={1.3} /></div>
        <div style={{position: 'absolute', left: 50, right: 50, top: 690, height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 34}}>{f >= n7 - 4 ? <><Odometer to={76} at={n7 - 2} frames={22} suffix="%" style={{fontSize: 170, color: C.navy}} /><div style={{...txt(42, 800, '#41566A'), width: 430}}>{f >= ev ? 'keep a person in the loop on every AI agent project' : 'of small and mid-sized business leaders'}</div></> : <div style={{...txt(56, 900), textAlign: 'center'}}>{'AI does the steps. People decide.'}</div>}</div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 28, textAlign: 'center', ...txt(34, 700, '#41566A'), opacity: lin(f, st, st + 8)}}>Source: AWS and Techaisle survey, 27 countries</div>
      </Rise>
    </AbsoluteFill>
  );
};

/** 8. SCRIPT scene 4: four systems open like valves on one pipe. */
export const Valves: React.FC = () => {
  const f = useCurrentFrame();
  const S: [string, string, number, keyof typeof IC, string][] = [['Missed-call replies', 'a quick, polite text', at(7, 'missed'), 'phone', '#FFE3D2'], ['Assistants', 'website and WhatsApp', at(7, 'website'), 'chat', '#E3F1CB'], ['Custom n8n flows', 'built for how you work', at(7, 'custom'), 'links', '#E2E0F7'], ['Connected systems', 'one place for all', at(7, 'connected'), 'gear', '#D5F0EC']];
  const y = (i: number) => 440 + i * 252;
  const run = S.reduce((s, r) => s + 0.25 * tw(f, r[2] - 8, r[2] + 4), 0);
  return (
    <AbsoluteFill>
      <World i={7} />
      <Heads out top={118} size={165} items={[['at AI Growth Pilot', 'We build', at(7, 'at'), at(7, 'build')]]} />
      <div style={{...center, ...abs(150, 580, 780, 610), borderRadius: 70, background: C.night, boxShadow: '0 40px 90px rgba(35,20,6,.35)', opacity: lin(f, 0, 7) * (1 - lin(f, S[0][2] - 9, S[0][2] - 3)), scale: String(1 - 0.2 * glide(f, S[0][2] - 9)), zIndex: 4}}><Logo w={640} /></div>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, opacity: lin(f, S[0][2] - 9, S[0][2] - 3)}}><Pipe d="M165 440 V1430" on={run} /></svg>
      {S.map(([t, d, a, ic, c], i) => { const on = f >= a - 4; return on ? <React.Fragment key={t}><div style={{...center, position: 'absolute', left: 65, top: y(i) + 18, width: 200, height: 200, borderRadius: 200, background: RUST, border: '10px solid #fff', boxSizing: 'border-box', rotate: `${(1 - glide(f, a - 4)) * -200}deg`, boxShadow: '0 16px 34px rgba(60,40,30,.3)', zIndex: 2}}><svg width="150" height="150" viewBox="-75 -75 150 150"><path d="M-54 0 H54 M0 -54 V54" stroke="#fff" strokeWidth="20" strokeLinecap="round" /><circle r="20" fill={INDIGO} /></svg></div>
        <Rise a={a - 2} box={[290, y(i), 730, 234]} from={[500, 0]} style={{borderRadius: 50, background: '#fff', border: `8px solid ${c}`, display: 'flex', alignItems: 'center', gap: 28, padding: '0 30px'}}><span style={{...center, width: 132, height: 132, borderRadius: 40, background: c, flexShrink: 0}}><Icon d={ic} s={78} /></span><div><div style={{...txt(50, 900), whiteSpace: 'nowrap'}}>{t}</div><div style={{...txt(40, 700, C.slate), marginTop: 4}}>{d}</div></div></Rise></React.Fragment> : null; })}
    </AbsoluteFill>
  );
};

/** 9. The missed call gets a polite text, then a person. */
export const Reply: React.FC = () => {
  const f = useCurrentFrame();
  const [mi, po, te, so, ho, he, ne, pe, ge] = [at(8, 'miss'), at(8, 'polite'), at(8, 'text'), at(8, 'sorry'), at(8, 'how'), at(8, 'help'), at(8, 'need'), at(8, 'person'), at(8, 'get')];
  return (
    <AbsoluteFill>
      <World i={8} />
      <Heads out top={118} size={155} mark={3} items={[['miss a call, and', 'A text goes out', 0, te], ['', 'Sorry', so - 3, so], ['how can we', 'Help?', ho, he], ['need a person?', 'They get one', ne, ge]]} />
      <Rise a={-4} box={[60, 440, 960, 990]} style={{borderRadius: 62, overflow: 'hidden', background: '#EEF2F8', display: 'flex', flexDirection: 'column'}}>
        <div style={{height: 130, background: INDIGO, display: 'flex', alignItems: 'center', gap: 22, padding: '0 34px', flexShrink: 0}}><Park size={88} /><span style={{...txt(48, 900, '#fff'), flex: 1}}>Parkside to Sol</span><Face who="sol" size={92} ring={LIME} mood={mix(-0.4, 1.4, lin(f, so, ge))} /></div>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 24, padding: 38}}>
          <div style={{alignSelf: 'center', display: 'flex', alignItems: 'center', gap: 18, background: '#FFDCD6', borderRadius: 50, padding: '14px 34px', ...txt(42, 900, '#A32619'), scale: String(1 + 0.05 * Math.sin(Math.PI * lin(f, mi, mi + 12)))}}><Icon d="phone" s={46} c="#A32619" w={10} />Missed call, 9:02</div>
          <Bub a={po} me s={48}>Sorry we missed you.{f >= ho - 2 ? ' How can we help?' : ''}<div style={{...txt(34, 700, '#41566A'), marginTop: 8}}>Reply STOP to end texts</div></Bub>
          <Bub a={he + 8} s={48}>My tap is leaking. Can I talk to someone?</Bub>
          {f < pe - 4 ? <div style={{marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 30, background: '#fff', borderRadius: 60, padding: '22px 34px', border: '8px solid #fff', opacity: 1 - lin(f, pe - 10, pe - 4)}}><Face who="sol" size={190} ring={LIME} mood={mix(-0.8, 1.2, lin(f, po, he))} /><div style={txt(52, 900)}>{f >= he + 8 ? 'Sol writes back' : f >= po ? 'Sol gets a text' : 'Sol gets no answer'}</div></div> : null}
          {f >= pe - 4 ? <div style={{marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 30, background: '#fff', borderRadius: 60, padding: '22px 34px', border: `8px solid ${f >= ge ? C.cyan : '#fff'}`, scale: String(snap(f, pe - 4))}}><Face who="mia" size={190} ring={RUST} mood={1.4} /><div style={{flex: 1}}><div style={txt(56, 900)}>Mia is calling Sol</div><div style={{...txt(42, 700, C.slate), marginTop: 4}}>She sees the chat</div></div>{f >= ge ? <Tick size={84} on={snap(f, ge)} /> : null}</div> : null}
        </div></Rise>
      <Note />
    </AbsoluteFill>
  );
};

/** 10. A failed step is retried, then a person is told. */
export const Alert: React.FC = () => {
  const f = useCurrentFrame();
  const [f1, tr, ag, sl, f2, tm, al, pr, hi] = [at(9, 'fails'), at(9, 'tries'), at(9, 'again'), at(9, 'still'), at(9, 'fails', 1), at(9, 'team'), at(9, 'alert'), at(9, 'problems'), at(9, 'hidden')];
  const bad = (f >= f1 && f < tr) || (f >= f2 && f < hi);
  const spin = 360 * tw(f, tr - 2, ag + 10);
  const shake = (a: number) => (f >= a ? Math.sin((f - a) * 1.4) * 12 * Math.exp(-(f - a) / 7) : 0);
  return (
    <AbsoluteFill>
      <World i={9} />
      <Heads out top={118} size={155} mark={3} items={[['what if a step', 'Fails?', 0, f1], ['it', 'Tries again', at(9, 'it'), tr], ['if it still fails', 'You get an alert', sl - 4, al], ['problems do not', 'Stay hidden', pr, hi]]} />
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}><Pipe d="M540 640 V800" on={tw(f, -4, 6)} /><Pipe d="M540 1020 V1130" on={tw(f, f2 + 2, tm + 4)} c={C.red} /></svg>
      <Rise a={-6} box={[190, 440, 700, 200]} style={{borderRadius: 50, display: 'flex', alignItems: 'center', gap: 30, padding: '0 40px'}}><span style={{...center, width: 120, height: 120, borderRadius: 36, background: ICE}}><Icon d="chat" s={72} /></span><div style={{flex: 1}}><div style={txt(52, 900)}>New repair job</div><div style={txt(42, 700, C.slate)}>Leaking tap, Sol</div></div><Tick size={70} /></Rise>
      <div style={{...card, ...abs(110, 780, 860, 260), borderRadius: 56, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 34, padding: '0 44px', background: bad ? '#FFE9E5' : '#fff', border: `9px solid ${bad ? C.red : f >= tr ? '#F2B84B' : '#fff'}`, translate: `${shake(f1) + shake(f2)}px 0`, opacity: lin(f, -2, 5)}}><span style={{...center, width: 150, height: 150, borderRadius: 44, background: bad ? C.red : '#FFF0C9', rotate: `${f >= tr && f < f2 ? spin : 0}deg`}}><Icon d={f >= tr && f < f2 ? 'again' : 'cal'} s={92} c={bad ? '#fff' : C.navy} /></span><div style={{flex: 1}}><div style={txt(58, 900)}>Book the visit</div><div style={{...txt(46, 850, bad ? C.red : '#41566A'), marginTop: 4}}>{f >= hi ? 'Booked by Mia' : f >= f2 ? 'Failed twice' : f >= tr ? 'Trying again' : f >= f1 ? 'Did not work' : 'Working on it'}</div></div>{bad ? <Tick size={90} bad on={snap(f, f >= f2 ? f2 : f1)} /> : f >= hi ? <Tick size={90} on={snap(f, hi)} /> : null}</div>
      {f >= tm - 6 ? <div style={{...card, ...abs(60, 1120, 960, 310), borderRadius: 60, boxSizing: 'border-box', border: `9px solid ${f >= hi ? C.cyan : RUST}`, display: 'flex', alignItems: 'center', gap: 36, padding: '0 44px', scale: String(snap(f, tm - 6))}}><Face who="mia" size={220} ring={RUST} mood={f >= pr ? 1.3 : 0.4} /><div style={{flex: 1}}><div style={txt(56, 900)}>{f >= pr ? 'Mia books it' : 'Please check this'}</div><div style={{...txt(42, 700, '#41566A'), marginTop: 6}}>{f >= pr ? 'Visit: Tuesday, 9:00' : 'The visit is not booked'}</div></div>{f >= hi ? <Tick size={100} on={snap(f, hi)} /> : <span style={{rotate: `${f >= al && f < pr ? Math.sin(f * 1.1) * 16 : 0}deg`, display: 'flex'}}><Icon d="bell" s={110} c={RUST} w={9} /></span>}</div> : null}
      <Note />
    </AbsoluteFill>
  );
};

/** 11. SCRIPT scene 5: loose tabs become one process. */
export const Remake: React.FC = () => {
  const f = useCurrentFrame();
  const [pa, ma, fo, co, pr, ca, en, as, ta, pp, rs] = [at(10, 'parkside'), at(10, 'manual'), at(10, 'follow'), at(10, 'connected'), at(10, 'process'), at(10, 'captures'), at(10, 'enquiries'), at(10, 'assigns'), at(10, 'tasks'), at(10, 'prepares'), at(10, 'responses')];
  const k = tw(f, co - 6, pr + 4);
  const T: [string, number, number, number, string][] = [['Emails', 80, 600, -7, ICE], ['Notes', 580, 640, 6, '#FFF0C9'], ['Sheet 4', 130, 860, 5, '#E3F1CB'], ['Voicemail', 540, 910, -5, '#FFE3D2'], ['Old list', 90, 1130, -4, '#E2E0F7'], ['To do?', 600, 1170, 8, '#fff']];
  const S: [string, string, keyof typeof IC, string, number, number][] = [['Enquiry captured', 'Leaking tap, unit 12', 'chat', ICE, ca, en], ['Task assigned', 'Gus, Tuesday 9:00', 'cal', '#E3F1CB', as, ta], ['Reply prepared', 'Mia approves it', 'pen', '#FFE3D2', pp, rs]];
  return (
    <AbsoluteFill>
      <World i={10} />
      <Heads out top={118} size={150} mark={5} items={[['imagine', 'Parkside', 0, pa], ['replacing', 'Manual follow-ups', ma - 4, ma], ['with one', 'Connected process', co - 3, co], ['that captures', 'Enquiries', ca, en], ['assigns', 'Tasks', as, ta], ['and prepares', 'Responses', pp, rs]]} />
      <Rise a={-4} box={[70, 436, 940, 116]} style={{borderRadius: 80, background: INDIGO, border: 0, display: 'flex', alignItems: 'center', gap: 22, padding: '0 22px'}}><Park size={84} /><span style={txt(42, 900, '#fff')}>Parkside Property Services</span></Rise>
      {k < 1 ? T.map(([t, x, y, r, c], i) => <div key={t} style={{...card, position: 'absolute', left: mix(x, 340, k), top: mix(y, 880, k) + Math.sin(f / 11 + i * 2) * 9, width: 400, height: 210, borderRadius: 34, background: '#fff', overflow: 'hidden', rotate: `${r * (1 - k)}deg`, opacity: lin(f, i * 2, 7 + i * 2) * (1 - k), scale: String(1 - 0.5 * k)}}><div style={{height: 76, background: c, display: 'flex', alignItems: 'center', paddingLeft: 26, ...txt(42, 900)}}>{t}</div><div style={{padding: 24, display: 'grid', gap: 16}}><div style={{height: 18, width: 300, borderRadius: 18, background: '#D5DCE2'}} /><div style={{height: 18, width: 220, borderRadius: 18, background: '#D5DCE2'}} /></div>{f >= fo ? <span style={{position: 'absolute', right: 14, top: 10}}><Tick size={56} bad on={snap(f, fo + i * 2)} /></span> : null}</div>) : null}
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, opacity: lin(k, 0.4, 1)}}><Pipe d="M165 640 V1370" on={0.1 * tw(f, ca, en) + 0.4 * tw(f, as - 6, as + 6) + 0.5 * tw(f, pp - 6, pp + 6)} /></svg>
      {S.map(([t, d, ic, c, a, b], i) => <div key={t} style={{...card, ...abs(60, 590 + i * 284, 960, 262), borderRadius: 52, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 32, padding: '0 40px', background: f >= a ? c : '#fff', border: `8px solid ${f >= b ? C.cyan : '#fff'}`, opacity: lin(k, 0.3, 1), scale: String((0.85 + 0.15 * k) * (1 + 0.04 * Math.sin(Math.PI * lin(f, a, a + 12))))}}><span style={{...center, width: 150, height: 150, borderRadius: 44, background: '#fff', flexShrink: 0}}><Icon d={ic} s={88} c={f >= a ? C.navy : '#9FACB7'} /></span><div style={{flex: 1}}><div style={txt(54, 900, f >= a ? C.navy : '#8C9BA8')}>{t}</div><div style={{...txt(42, 700, '#41566A'), marginTop: 4, opacity: lin(f, a, a + 6)}}>{d}</div></div>{f >= a && i ? <Face who={i === 1 ? 'gus' : 'mia'} size={130} ring={RUST} /> : null}{f >= b ? <Tick size={76} on={snap(f, b)} /> : null}</div>)}
      <div style={{position: 'absolute', right: 30, top: 456, rotate: '5deg', zIndex: 5}}>{f < co - 6 ? <Pill at={ma} tone="bad" size={50}>Before</Pill> : <Pill at={pr} tone="good" size={50}>After</Pill>}</div>
      <Note />
    </AbsoluteFill>
  );
};

/** 12. SCRIPT scene 5, end: the routine runs, people do the human work. */
export const Human: React.FC = () => {
  const f = useCurrentFrame();
  const [te, fo, wo, ne, hu, an] = [at(11, 'team'), at(11, 'focus'), at(11, 'work'), at(11, 'needs'), at(11, 'human'), at(11, 'attention')];
  const fix = tw(f, wo, hu);
  return (
    <AbsoluteFill>
      <World i={11} />
      <Heads out top={118} size={155} mark={1} items={[['the team can', 'Focus', te - 2, fo], ['on work that needs', 'People', ne - 2, hu]]} />
      <Rise a={-6} box={[60, 440, 960, 640]} style={{borderRadius: 60, background: ICE, overflow: 'hidden', border: `9px solid ${f >= hu ? C.cyan : '#fff'}`}}><div style={{position: 'absolute', left: 30, top: 70}}><Item size={520}><Tap leak={1 - fix} /></Item></div><div style={{position: 'absolute', left: 60, top: 20, rotate: `${Math.sin(f / 4) * 16 * (1 - lin(f, hu, hu + 8))}deg`, transformOrigin: '50% 80%'}}><Item size={330}><g transform="scale(.8)"><Wrench c={RUST} /></g></Item></div><div style={{position: 'absolute', right: 40, top: 120}}><Face who="gus" size={400} ring={RUST} mood={mix(0.8, 1.6, fix)} /></div>{f >= hu ? <div style={{position: 'absolute', left: 90, bottom: 34}}><Pill at={hu} tone="good" size={56}>Tap fixed</Pill></div> : null}</Rise>
      <Rise a={2} box={[60, 1110, 560, 320]} style={{borderRadius: 54, display: 'flex', alignItems: 'center', gap: 28, padding: '0 36px'}}><Face who="sol" size={220} ring={LIME} mood={mix(0.5, 1.6, lin(f, hu, an))} /><span style={{...txt(50, 900)}}>{f >= an - 4 ? 'Thank you, Gus!' : 'Nice to meet you'}</span></Rise>
      <Rise a={6} box={[650, 1110, 370, 320]} style={{...card, ...center, flexDirection: 'column', gap: 16, borderRadius: 54, background: INDIGO, border: 0}}><div style={{rotate: `${f * 3}deg`, display: 'flex'}}><Icon d="gear" s={130} c={C.cyan} /></div><span style={{...txt(40, 850, '#fff'), textAlign: 'center'}}>Routine steps<br />running</span></Rise>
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
      <Heads dark top={620} size={150} mark={1} items={[['work smarter,', 'Not harder', 0, at(12, 'not')], ['automate', 'The routine', at(12, 'automate'), at(12, 'routine')]]} />
      <CommentBox word="AUTOMATE" from={at(12, 'comment')} typeAt={at(12, 'automate', 1)} />
    </AbsoluteFill>
  );
};
