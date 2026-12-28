import React from 'react';
import {Full} from '../../kit/lift';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, card, center, fontFamily, lin, tw} from '../../kit/theme';
import {Odometer, Pill, glide, hop, serif, snap, speedBlur} from '../../kit/motion';
import {CommentBox, Heads, Note, abs, big, mix, wordTimer} from '../../kit/service';
import {Logo} from '../Branding/Scenes';
import {Clip, INK, ORANGE, PINE, Peak, SAND, Shot, Wave, World, speech} from './gym';
import voice from './voice.json';

const at = wordTimer(voice);
const txt = (size: number, weight = 700, color: string = C.navy): React.CSSProperties => ({fontFamily, fontSize: size, fontWeight: weight, color, letterSpacing: '-0.02em', lineHeight: 1.2});
const Rise: React.FC<{a: number; box: [number, number, number, number]; from?: [number, number]; children?: React.ReactNode; style?: React.CSSProperties}> = ({a, box, from = [0, 220], children, style}) => {
  const f = useCurrentFrame();
  const p = glide(f, a);
  return <div style={{...card, ...abs(...box), boxSizing: 'border-box', opacity: lin(f, a, a + 7), translate: `${(1 - p) * from[0]}px ${(1 - p) * from[1]}px`, filter: speedBlur((x) => (from[0] + from[1]) * glide(x, a), f, 0.1, 10), ...style}}>{children}</div>;
};
const Tick: React.FC<{size: number; on?: number}> = ({size, on = 1}) => <span style={{...center, display: 'inline-flex', width: size, height: size, borderRadius: size, background: C.cyan, scale: String(on), flexShrink: 0}}><svg width={size * 0.56} height={size * 0.56} viewBox="0 0 20 20" fill="none" stroke={C.night} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11 L8 16 L17 5" /></svg></span>;
/** Camera marks on raw footage. */
const Rec: React.FC<{f: number; s?: number}> = ({f, s = 1}) => <div style={{position: 'absolute', left: 26 * s, top: 22 * s, display: 'flex', alignItems: 'center', gap: 12 * s, ...txt(34 * s, 800, '#fff')}}><span style={{width: 24 * s, height: 24 * s, borderRadius: 24, background: C.red, opacity: f % 30 < 18 ? 1 : 0.25}} />REC</div>;
const Caption: React.FC<{words: string[]; on: number; size: number; bottom: number}> = ({words, on, size, bottom}) => <div style={{position: 'absolute', left: 0, right: 0, bottom, display: 'flex', justifyContent: 'center', gap: size * 0.18}}>{words.map((w, i) => <span key={w} style={{...txt(size, 900, i === on ? C.night : '#fff'), background: i === on ? C.cyan : 'rgba(10,20,30,.82)', padding: `${size * 0.1}px ${size * 0.26}px`, borderRadius: size * 0.28, whiteSpace: 'nowrap'}}>{w}</span>)}</div>;
const Badge: React.FC<{size: number}> = ({size}) => <span style={{...center, display: 'inline-flex', background: '#fff', borderRadius: size * 0.25, padding: `${size * 0.16}px ${size * 0.2}px`}}><Peak size={size} /></span>;
const Lower: React.FC<{p: number; s?: number; bottom: number}> = ({p, s = 1, bottom}) => <div style={{position: 'absolute', left: 0, bottom, display: 'flex', alignItems: 'center', gap: 18 * s, height: 96 * s, padding: `0 ${34 * s}px 0 ${26 * s}px`, background: ORANGE, borderRadius: `0 ${20 * s}px ${20 * s}px 0`, translate: `${(p - 1) * 460 * s}px 0`}}><Peak size={64 * s} c="#fff" /><span style={txt(42 * s, 900, INK)}>Maya, coach</span></div>;

/** 1. SCRIPT scene 1: flat clips scroll past; then the same clip gets the right edit. */
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const [st, sto, ed, wo] = [at(0, 'strong'), at(0, 'storytelling'), at(0, 'edit'), at(0, 'worth')];
  const H = 960;
  const sc = (x: number) => hop(x, [[-30, 0], [10, H], [30, 2 * H], [48, 3 * H]], glide);
  const shot: Shot = f < st ? 'wide' : f < sto ? 'mid' : f < ed ? 'low' : 'face';
  const cut = f < sto ? st : f < ed ? sto : ed;
  const on = f >= st;
  return (
    <AbsoluteFill>
      <World i={0} />
      <Heads dark out top={118} size={155} mark={3} items={[['people scroll past', 'Ordinary videos', -24, 2], ['strong visuals and', 'Storytelling', st - 3, sto], ['and the right', 'Edit', at(0, 'and') - 1, ed], ['make your brand', 'Worth watching', at(0, 'can'), wo]]} />
      <div style={{...abs(230, 430, 620, 1020), borderRadius: 84, background: '#02090F', padding: 18, boxSizing: 'border-box', border: `4px solid ${on ? C.cyan : '#3B4A57'}`, boxShadow: on ? '0 0 110px rgba(0,220,255,.35)' : '0 50px 120px rgba(0,0,0,.6)', scale: String(1 + (on ? 0.045 * Math.sin(Math.PI * lin(f, cut, cut + 8)) : 0))}}>
        <div style={{position: 'relative', height: '100%', borderRadius: 64, overflow: 'hidden', background: '#000'}}>
          {!on ? <div style={{translate: `0 ${-sc(f)}px`, filter: speedBlur(sc, f, 0.08, 14)}}>{(['wide', 'room', 'low', 'wide'] as Shot[]).map((s, i) => <Clip key={i} w={576} h={H} t={f + i * 20} shot={s} raw dim={[0, 0.25, 0, 0][i]} style={{marginBottom: 0}}><Rec f={f} /></Clip>)}</div>
            : <Clip w={576} h={H + 20} t={f} shot={shot} push={0.0016 * (f - cut)}>
              <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(transparent 55%, rgba(10,20,30,.6))'}} />
              <div style={{position: 'absolute', left: 26, top: 30, display: 'flex', alignItems: 'center', gap: 16, background: '#fff', borderRadius: 50, padding: '10px 28px 10px 22px', ...txt(40, 900, INK), opacity: lin(f, st + 4, st + 10)}}><Peak size={70} />Summit</div>
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 150, textAlign: 'center', ...big, fontSize: 88, color: '#fff'}}>{f < sto ? 'Start' : f < ed ? 'where you' : 'are.'}</div>
              <div style={{position: 'absolute', left: 40, right: 40, bottom: 70, height: 12, borderRadius: 12, background: 'rgba(255,255,255,.4)'}}><div style={{height: 12, borderRadius: 12, width: `${lin(f, st, wo + 50) * 100}%`, background: C.cyan}} /></div>
            </Clip>}
          {on && f < cut + 3 ? <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: 0.55 * (1 - (f - cut) / 3)}} /> : null}
        </div>
      </div>
      <Note dark />
    </AbsoluteFill>
  );
};

/** 2. The same clip, in step: raw above, edited below. */
export const Twice: React.FC = () => {
  const f = useCurrentFrame();
  const [tw2, raw, ed] = [at(1, 'twice'), at(1, 'raw'), at(1, 'edited')];
  const n = Math.max(0, f - ed);
  const k = Math.floor(n / 16) % 3;
  const shot = (['mid', 'low', 'face'] as Shot[])[k];
  return (
    <AbsoluteFill>
      <World i={1} />
      <Heads dark out top={118} size={165} mark={2} items={[['here is the same clip', 'Twice', 0, tw2], ['this one is', 'Raw', raw - 12, raw], ['and this one is', 'Edited', at(1, 'and'), ed]]} />
      <Rise a={-4} box={[70, 440, 940, 480]} from={[-300, 0]} style={{borderRadius: 44, overflow: 'hidden', border: `6px solid ${f >= raw && f < ed - 10 ? '#fff' : '#4A5863'}`}}><Clip w={928} h={468} t={f} raw><Rec f={f} /></Clip></Rise>
      <Rise a={tw2 - 6} box={[70, 950, 940, 480]} from={[300, 0]} style={{borderRadius: 44, overflow: 'hidden', border: `6px solid ${f >= ed ? C.cyan : '#4A5863'}`, boxShadow: f >= ed ? '0 0 90px rgba(0,220,255,.45)' : undefined}}>
        <Clip w={928} h={468} t={f} raw={f < ed} shot={f < ed ? 'wide' : shot} push={f < ed ? 0 : 0.003 * (n % 16)}>{f < ed ? <Rec f={f} /> : <><div style={{position: 'absolute', inset: 0, background: 'linear-gradient(transparent 50%, rgba(10,20,30,.5))'}} /><div style={{position: 'absolute', right: 30, top: 26}}><Badge size={80} /></div><Lower p={glide(f, ed + 8)} bottom={130} s={0.85} /><Caption words={['Start', 'where', 'you are']} on={k} size={52} bottom={30} /></>}</Clip>
      </Rise>
      <div style={{position: 'absolute', left: 100, top: 830, zIndex: 3}}><Pill at={raw} tone="plain" size={46}>Raw</Pill></div>
      <div style={{position: 'absolute', right: 100, top: 912, zIndex: 3}}><Pill at={ed + 4} tone="good" size={46}>Edited</Pill></div>
      <Note dark />
    </AbsoluteFill>
  );
};

/** 3. SCRIPT scene 2: a raw timeline with dead air, uneven light and unclear sound. */
export const Problem: React.FC = () => {
  const f = useCurrentFrame();
  const a = [at(2, 'unstructured'), at(2, 'pacing'), at(2, 'unclear')];
  const [ha, re] = [at(2, 'hard'), at(2, 'remember')];
  const head = lin(f, -10, 210);
  const dead = (i: number) => (i > 9 && i < 19) || (i > 28 && i < 40);
  return (
    <AbsoluteFill>
      <World i={2} />
      <Heads dark out top={118} size={160} items={[['the footage is', 'Unstructured', -4, a[0] + 2], ['the pacing is', 'Poor', at(2, 'poor') - 2, a[1]], ['the message is', 'Unclear', at(2, 'and'), a[2]], ['so it is', 'Hard to watch', at(2, 'can') + 4, ha], ['and hard to', 'Remember', at(2, 'or'), re]]} />
      <Rise a={-6} box={[70, 440, 940, 470]} style={{borderRadius: 44, overflow: 'hidden', border: '6px solid #4A5863'}}><Clip w={928} h={458} t={f * 0.55} raw dim={0.18 + 0.12 * Math.sin(f / 9) + 0.35 * lin(f, ha, ha + 14)}><Rec f={f} /><div style={{position: 'absolute', right: 30, top: 24, ...txt(38, 800, '#fff')}}>0{Math.floor(3 + f / 60)}:{String(Math.floor(f / 1.2) % 60).padStart(2, '0')}</div>{f >= a[1] && f < ha ? <div style={{...center, position: 'absolute', inset: 0, ...txt(74, 900, '#fff'), letterSpacing: '0.2em', opacity: 0.5 + 0.4 * Math.sin(f / 5)}}>. . .</div> : null}</Clip></Rise>
      <Rise a={-2} box={[70, 940, 940, 480]} style={{borderRadius: 44, background: '#18232C', border: '4px solid #3B4A57', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 30, top: 34, display: 'flex', gap: 8}}>{Array.from({length: 8}, (_, i) => <div key={i} style={{borderRadius: 14, overflow: 'hidden', rotate: f >= a[0] ? `${[-5, 3, -2, 6, -4, 2, 5, -3][i] * glide(f, a[0])}deg` : undefined, translate: `0 ${f >= a[0] ? [8, -10, 14, -4, 10, -12, 6, -8][i] * glide(f, a[0]) : 0}px`}}><Clip w={102} h={140} t={i * 23} raw shot={(['wide', 'room', 'mid', 'wide', 'room', 'low', 'wide', 'room'] as Shot[])[i]} dim={[0, 0.5, -0.4, 0.3, 0, 0.55, -0.3, 0.2][i]} /></div>)}</div>
        <div style={{position: 'absolute', left: 30, top: 222}}><Wave w={872} h={150} n={52} c={f >= a[2] ? '#E8604F' : '#6F8798'} amp={(i) => (dead(i) ? 0.04 : f >= a[2] ? 0.25 + 0.7 * Math.abs(Math.sin(i * 7.3 + f)) : speech(i) * 0.8)} /></div>
        {[[196, 160], [508, 206]].map(([x, w], i) => <div key={x} style={{...center, position: 'absolute', left: x, top: 214, width: w, height: 166, borderRadius: 18, border: `5px dashed ${C.red}`, background: '#18232C', ...txt(36, 800, '#FFB3A8'), boxSizing: 'border-box', opacity: lin(f, a[1] - 4 + i * 5, a[1] + 2 + i * 5)}}>Silence</div>)}
        <div style={{position: 'absolute', left: 30 + 872 * head, top: 14, width: 6, height: 380, background: '#fff', borderRadius: 6}} />
        <div style={{position: 'absolute', left: 30, top: 398, ...txt(38, 700, '#9FB2C1')}}>One long clip, no plan</div>
      </Rise>
      <Note dark />
    </AbsoluteFill>
  );
};

const Preview: React.FC<{f: number; on: number[]}> = ({f, on}) => {
  const [cu, so, ca, gr] = on;
  const n = Math.max(0, f - cu), k = Math.floor(n / 18) % 3;
  return <Clip w={888} h={468} t={f} raw={f < cu} grade={f < cu ? 0 : 1} shot={f < cu ? 'wide' : (['mid', 'low', 'face'] as Shot[])[k]} push={f < cu ? 0 : 0.003 * (n % 18)}>
    {f >= so ? <div style={{position: 'absolute', right: 26, top: 26}}><Wave w={120} h={70} n={7} c={C.blue} amp={(i) => 0.3 + 0.6 * Math.abs(Math.sin(i + f / 4))} /></div> : null}
    {f >= gr ? <><div style={{position: 'absolute', left: 26, top: 22}}><Badge size={80} /></div><Lower p={glide(f, gr)} bottom={122} s={0.85} /></> : null}
    {f >= ca ? <Caption words={['Start', 'where', 'you are']} on={k} size={52} bottom={26} /> : null}
  </Clip>;
};

/** 4. SCRIPT scene 3: raw footage becomes a story, track by track. */
export const Edit: React.FC = () => {
  const f = useCurrentFrame();
  const a = [at(3, 'cuts'), at(3, 'sound'), at(3, 'captions'), at(3, 'graphics')];
  const [st, me] = [at(3, 'structured'), at(3, 'message')];
  const col = [C.blue, '#2BB59B', '#8F7BE8', ORANGE];
  const head = (Math.max(0, f - 6) % 120) / 120;
  return (
    <AbsoluteFill>
      <World i={3} />
      <Heads out top={118} size={160} mark={2} items={[['video editing turns raw footage', 'Into a story', 0, st], ['using', 'Four layers', at(3, 'using') - 2, a[0]], ['so the message is', 'Clear', at(3, 'to') - 2, me]]} />
      <Rise a={-4} box={[90, 440, 900, 480]} style={{borderRadius: 44, overflow: 'hidden', border: `6px solid ${f >= a[0] ? C.cyan : '#fff'}`}}><Preview f={f} on={a} /></Rise>
      <Rise a={2} box={[60, 950, 960, 480]} style={{borderRadius: 44, background: '#18232C', border: 0, overflow: 'hidden'}}>
        {['Cuts', 'Sound', 'Captions', 'Graphics'].map((l, i) => { const on = f >= a[i]; const p = glide(f, a[i]); return <div key={l} style={{position: 'absolute', left: 24, right: 24, top: 26 + i * 109, height: 98, display: 'flex', gap: 14}}>
          <div style={{...center, width: 220, borderRadius: 22, background: on ? col[i] : '#2A3946', ...txt(44, 900, on ? C.night : '#7F94A5')}}>{l}</div>
          <div style={{position: 'relative', flex: 1, borderRadius: 22, background: '#22303C', overflow: 'hidden'}}>
            {i === 0 && !on ? <div style={{position: 'absolute', inset: 8, borderRadius: 14, background: '#5B6D7B'}} /> : null}
            {on ? i === 1 ? <div style={{position: 'absolute', left: 14, top: 10, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`}}><Wave w={650} h={78} n={46} c={col[1]} amp={speech} /></div> : [[0, 150], [170, 120], [305, 190], [510, 150]].map(([x, w], n) => <div key={x} style={{position: 'absolute', left: 8 + x + (1 - p) * n * (i ? 60 : -14), top: 8, width: i === 2 ? w - 26 : i === 3 ? (n % 2 ? 0 : w) : w, height: 82, borderRadius: 14, overflow: 'hidden', background: col[i], opacity: lin(f, a[i] + n * 2, a[i] + 4 + n * 2)}}>{i === 0 ? <Clip w={w} h={82} t={n * 20} shot={(['mid', 'low', 'face', 'mid'] as Shot[])[n]} /> : null}</div>) : null}
          </div>
        </div>; })}
        <div style={{position: 'absolute', left: 262 + 674 * head, top: 14, width: 6, height: 450, background: '#fff', borderRadius: 6, boxShadow: '0 0 20px rgba(255,255,255,.6)'}} />
      </Rise>
    </AbsoluteFill>
  );
};

/** 5. ADDED figure: a player whose progress bar stops at 94%. */
export const Trust: React.FC = () => {
  const f = useCurrentFrame();
  const [ma, la, n, vq, tr] = [at(4, 'matters'), at(4, 'survey'), at(4, '94%'), at(4, 'quality', 1), at(4, 'trust')];
  const p = tw(f, n - 4, n + 30);
  return (
    <AbsoluteFill>
      <World i={4} />
      <Heads out top={118} size={165} mark={2} items={[['video', 'Quality matters', 0, ma], ['in a survey', '94%', at(4, 'in'), n], ['quality affects how much people', 'Trust a brand', at(4, 'affects') - 2, tr]]} />
      <Rise a={-2} box={[70, 440, 940, 980]} style={{borderRadius: 54, overflow: 'hidden', background: '#fff'}}>
        <Clip w={940} h={560} t={f} shot="mid" grade={Math.min(1, Math.max(0, lin(f, 4, ma + 6)))} push={0.0006 * f}><div style={{position: 'absolute', inset: 0, background: `rgba(10,20,30,${0.62 * lin(f, n - 8, n - 2)})`}} /><div style={{...center, position: 'absolute', inset: 0, opacity: lin(f, n - 4, n)}}><Odometer to={94} at={n - 4} frames={24} suffix="%" style={{fontSize: 250, color: '#fff'}} /></div>{f < n - 4 ? <div style={{...center, position: 'absolute', inset: 0}}><span style={{...center, width: 150, height: 150, borderRadius: 150, background: '#fff', scale: String(1 + 0.05 * Math.sin(f / 5))}}><svg width="62" height="70" viewBox="0 0 44 50"><path d="M6 4 L42 25 L6 46 Z" fill={C.blue} /></svg></span></div> : null}</Clip>
        <div style={{position: 'absolute', left: 50, right: 50, top: 608, height: 30, borderRadius: 30, background: '#E3EAF0'}}><div style={{height: 30, borderRadius: 30, width: `${94 * p}%`, background: C.blue}} /><span style={{position: 'absolute', left: `calc(${94 * p}% - 30px)`, top: -15, width: 60, height: 60, borderRadius: 60, background: C.cyan, border: `7px solid ${C.night}`, boxSizing: 'border-box'}} /></div>
        <div style={{position: 'absolute', left: 50, right: 50, top: 690, display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: lin(f, vq - 4, vq + 4)}}>
          <div style={{...center, width: 370, height: 130, borderRadius: 40, background: '#E6F5FF', ...txt(48, 900)}}>Video quality</div>
          <svg width="90" height="60" viewBox="0 0 90 60" fill="none" stroke={C.blue} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"><path d="M6 30 H80 M56 8 L82 30 L56 52" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tw(f, vq + 6, tr)} /></svg>
          <div style={{...center, gap: 16, width: 370, height: 130, borderRadius: 40, background: f >= tr ? C.night : '#EEF2F6', ...txt(48, 900, f >= tr ? C.ice : '#8FA3B5')}}>Brand trust{f >= tr ? <Tick size={54} on={snap(f, tr)} /> : null}</div>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, textAlign: 'center', ...txt(35, 700, '#41566A'), opacity: lin(f, la, la + 8)}}>Consumers who say quality affects their trust.<br />Source: Wyzowl survey</div>
      </Rise>
    </AbsoluteFill>
  );
};

/** 6. SCRIPT scene 4: three formats and four finishing touches from the same footage. */
export const Services: React.FC = () => {
  const f = useCurrentFrame();
  const g = at(5, 'transform');
  const s = glide(f, g - 4), m = glide(f, at(5, 'cinematic') - 10), fh = mix(840, 450, m), fy = mix(520, 440, m);
  const fm: [string, number, [number, number, number, number], Shot][] = [['Reels', at(5, 'reels'), [70, fy, 270, fh], 'mid'], ['Shorts', at(5, 'shorts'), [362, fy, 270, fh], 'low'], ['Promo videos', at(5, 'promotional'), [654, fy, 356, fh], 'face']];
  const ft: [string, string, number][] = [['Cinematic editing', 'cuts and colour', at(5, 'cinematic')], ['Branded intros', 'your logo, your look', at(5, 'branded')], ['Polished graphics', 'titles and labels', at(5, 'polished')], ['Captions', 'professional and clear', at(5, 'professional')]];
  const ic = ['M14 26 H86 V74 H14 Z M14 42 H86 M32 26 L24 42 M54 26 L46 42 M76 26 L68 42', 'M12 78 L42 26 L58 52 L68 38 L90 78 Z', 'M14 20 H60 V44 H14 Z M34 56 H86 V80 H34 Z', 'M12 26 H88 V74 H12 Z M26 50 H50 M60 50 H74 M26 62 H42 M52 62 H74'];
  return (
    <AbsoluteFill>
      <World i={5} />
      <Heads out top={118} size={165} items={[['at AI Growth Pilot, we', 'Transform', at(5, 'at'), g], ['footage into', 'Video', at(5, 'into'), at(5, 'engaging') + 4], ['finished with', 'Care', at(5, 'with'), at(5, 'cinematic')]]} />
      <div style={{...center, ...abs(120, 560, 840, 660), borderRadius: 70, background: C.night, boxShadow: '0 40px 90px rgba(6,20,35,.35)', opacity: lin(f, 0, 7) * (1 - lin(f, g, g + 8)), scale: String(1 - 0.2 * s)}}><Logo w={700} /></div>
      {fm.map(([l, a, b, sh], i) => f >= g ? <Rise key={l} a={g + i * 4} box={b} style={{borderRadius: 40, overflow: 'hidden', border: `6px solid ${f >= a ? C.blue : '#fff'}`, scale: String(1 + 0.05 * Math.sin(Math.PI * lin(f, a, a + 10)))}}><Clip w={b[2] - 12} h={b[3] - 12} t={f + i * 9} shot={f >= a ? sh : 'wide'} raw={f < a} push={f >= a ? 0.001 * Math.min(120, f - a) : 0} /><div style={{...center, position: 'absolute', left: 0, right: 0, bottom: 0, height: 104, background: f >= a ? C.blue : 'rgba(40,52,62,.8)', ...txt(46, 900, f >= a ? C.night : '#C2CDD6')}}>{l}</div></Rise> : null)}
      {ft.map(([t, d, a], i) => f >= a - 5 ? <Rise key={t} a={a - 5} box={[70 + (i % 2) * 480, 920 + Math.floor(i / 2) * 264, 460, 244]} from={[i % 2 ? 240 : -240, 0]} style={{borderRadius: 40, padding: '26px 34px', borderColor: C.cyan, borderWidth: 5}}><svg width="92" height="92" viewBox="0 0 100 100" fill="none" stroke={C.blue} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"><path d={ic[i]} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tw(f, a - 2, a + 16)} /></svg><div style={{...txt(47, 900), marginTop: 4, whiteSpace: 'nowrap'}}>{t}</div><div style={txt(35, 700, C.slate)}>{d}</div></Rise> : null)}
      <Note />
    </AbsoluteFill>
  );
};

/** 7. Stage one: pick the best moments, close the silent gaps. */
export const Select: React.FC = () => {
  const f = useCurrentFrame();
  const [se, mo, tr, si] = [at(6, 'select'), at(6, 'moments'), at(6, 'trim'), at(6, 'silence')];
  const best = [1, 3, 8];
  const c = glide(f, si + 2);
  const seg = [[0, 190, 1], [190, 130, 0], [320, 230, 1], [550, 120, 0], [670, 190, 1]];
  let x = 0;
  return (
    <AbsoluteFill>
      <World i={6} />
      <Heads out top={118} size={160} items={[['first, we select the', 'Best moments', 0, mo], ['and we trim the', 'Silence', at(6, 'and'), si]]} />
      <div style={{...abs(70, 440, 940, 600), display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18}}>{Array.from({length: 9}, (_, i) => { const k = best.indexOf(i); const a = se + k * 7; const on = k >= 0 && f >= a; return <div key={i} style={{position: 'relative', height: 188, borderRadius: 26, overflow: 'hidden', border: `7px solid ${on ? C.cyan : '#fff'}`, boxSizing: 'border-box', opacity: lin(f, i - 4, i + 3) * (k < 0 ? 1 - 0.6 * lin(f, mo, mo + 8) : 1), scale: String(on ? 1 + 0.05 * snap(f, a) : 1 - 0.05 * lin(f, mo, mo + 8)), zIndex: on ? 2 : 1, boxShadow: '0 14px 34px rgba(60,35,15,.2)'}}><Clip w={302} h={188} t={i * 19 + f} shot={(['wide', 'mid', 'room', 'low', 'wide', 'room', 'wide', 'room', 'face'] as Shot[])[i]} raw={!on} grade={on ? 1 : 0} />{on ? <span style={{position: 'absolute', right: 14, top: 14}}><Tick size={62} on={snap(f, a)} /></span> : null}</div>; })}</div>
      <Rise a={4} box={[70, 1080, 940, 340]} style={{borderRadius: 44, background: '#18232C', border: 0}}>
        <div style={{position: 'absolute', left: 40, top: 30, ...txt(42, 800, '#C9D6E0')}}>{f >= si ? 'Tight and clear' : 'Voice track'}</div>
        {seg.map(([, w, v], i) => { const cur = v ? w : w * (1 - c); const left = 40 + x; x += cur + (v ? 6 : 0); return <div key={i} style={{...center, position: 'absolute', left, top: 116, width: cur, height: 180, borderRadius: 18, overflow: 'hidden', boxSizing: 'border-box', background: v ? '#1F4A47' : 'transparent', border: v || f < tr - 4 ? undefined : `5px dashed ${C.red}`, opacity: v ? 1 : 1 - c}}>{v ? <Wave w={w - 24} h={130} n={Math.round(w / 15)} c="#2BD5B4" amp={(j) => speech(j + i * 7)} /> : <span style={{width: '80%', height: 6, borderRadius: 6, background: '#5B6D7B'}} />}</div>; })}
      </Rise>
      <Note />
    </AbsoluteFill>
  );
};

/** 8. Stage two: colour, wiped across the same shots. */
export const Colour: React.FC = () => {
  const f = useCurrentFrame();
  const [fi, co, ev, ma] = [at(7, 'fix'), at(7, 'colour'), at(7, 'every'), at(7, 'matches')];
  const x = 940 * tw(f, co - 6, co + 20);
  const small: Shot[] = ['low', 'face', 'room'];
  return (
    <AbsoluteFill>
      <World i={7} />
      <Heads out top={118} size={165} mark={1} items={[['then we fix the', 'Colour', 0, co], ['so every shot', 'Matches', at(7, 'so'), ma]]} />
      <Rise a={-4} box={[70, 440, 940, 560]} style={{borderRadius: 48, overflow: 'hidden', border: 0}}>
        <Clip w={940} h={560} t={f} shot="mid" grade={0} />
        <div style={{position: 'absolute', left: 0, top: 0, width: x, height: 560, overflow: 'hidden'}}><Clip w={940} h={560} t={f} shot="mid" /></div>
        {x > 0 && x < 936 ? <div style={{position: 'absolute', left: x - 5, top: 0, width: 10, height: 560, background: '#fff'}}><span style={{...center, position: 'absolute', left: -40, top: 235, width: 90, height: 90, borderRadius: 90, background: '#fff', ...txt(44, 900, C.blue), boxShadow: '0 10px 26px rgba(0,0,0,.3)'}}>↔</span></div> : null}
        <div style={{position: 'absolute', left: 30, bottom: 26, ...txt(40, 900, '#fff'), background: 'rgba(10,20,30,.75)', borderRadius: 40, padding: '8px 28px'}}>{x > 470 ? 'Warm and clear' : 'Flat and grey'}</div>
      </Rise>
      {small.map((s, i) => { const on = lin(f, ev + i * 6, ev + 8 + i * 6); return <Rise key={s} a={2 + i * 3} box={[70 + i * 320, 1036, 300, 220]} style={{borderRadius: 32, overflow: 'hidden', border: `6px solid ${on >= 1 ? C.cyan : '#fff'}`}}><Clip w={288} h={208} t={f + i * 14} shot={s} grade={on} dim={[0.3, -0.25, 0.15][i] * (1 - on)} /></Rise>; })}
      <Rise a={fi} box={[70, 1290, 940, 136]} style={{borderRadius: 68, display: 'flex', alignItems: 'center', justifyContent: 'space-evenly'}}>{[['Light', 0.62, GOLDY], ['Colour', 0.8, ORANGE], ['Contrast', 0.7, PINE]].map(([l, v, c], i) => <div key={String(l)} style={{display: 'flex', alignItems: 'center', gap: 16, ...txt(36, 800)}}>{l}<span style={{position: 'relative', width: 120, height: 16, borderRadius: 16, background: '#E3EAF0'}}><span style={{position: 'absolute', left: 110 * Number(v) * glide(f, co - 4 + i * 4) - 14, top: -12, width: 40, height: 40, borderRadius: 40, background: c as string, border: '5px solid #fff', boxSizing: 'border-box', boxShadow: '0 4px 12px rgba(0,0,0,.3)'}} /></span></div>)}</Rise>
      <Note />
    </AbsoluteFill>
  );
};
const GOLDY = '#F4C257';

/** 9. Stage three: a clean voice, with the music under it. */
export const Mix: React.FC = () => {
  const f = useCurrentFrame();
  const [cl, vo, ba, mu, un] = [at(8, 'clean'), at(8, 'voice'), at(8, 'balance'), at(8, 'music'), at(8, 'under')];
  const c = tw(f, cl, vo + 10);
  const duck = tw(f, mu, un + 6);
  const fader = (l: string, v: number, col: string, i: number) => <div key={l} style={{...center, flexDirection: 'column', gap: 20, flex: 1}}><div style={{position: 'relative', width: 26, height: 280, borderRadius: 26, background: '#2A3946'}}><div style={{position: 'absolute', left: 0, bottom: 0, width: 26, height: 280 * v, borderRadius: 26, background: col, opacity: 0.75 + 0.25 * Math.sin(f / 3 + i)}} /><span style={{position: 'absolute', left: -42, bottom: 280 * v - 30, width: 110, height: 60, borderRadius: 18, background: '#fff', boxShadow: '0 8px 20px rgba(0,0,0,.4)'}}><span style={{position: 'absolute', left: 16, right: 16, top: 26, height: 8, borderRadius: 8, background: col}} /></span></div><span style={txt(44, 900, '#fff')}>{l}</span></div>;
  return (
    <AbsoluteFill>
      <World i={8} />
      <Heads out top={118} size={165} items={[['we clean the', 'Voice', 0, vo], ['and balance the', 'Music', at(8, 'and'), mu]]} />
      <Rise a={-4} box={[70, 440, 940, 460]} style={{borderRadius: 48, background: '#fff'}}>
        <div style={{position: 'absolute', left: 44, right: 44, top: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'center', ...txt(46, 900)}}>Voice{f >= vo + 6 ? <Pill at={vo + 6} tone="good" size={38}>Clean</Pill> : <span style={{color: C.red}}>Noisy</span>}</div>
        <div style={{position: 'absolute', left: 44, top: 130}}><Wave w={852} h={170} n={50} c={C.blue} amp={(i) => speech(i) + (1 - c) * 0.35 * Math.abs(Math.sin(i * 9.1 + f * 1.3))} /></div>
        <div style={{position: 'absolute', left: 44, top: 326}}><Wave w={852} h={mix(120, 70, duck)} n={50} c={ORANGE} amp={(i) => 0.45 + 0.4 * Math.abs(Math.sin(i * 0.5 + f / 9))} /></div>
        <div style={{position: 'absolute', right: 44, top: 300, ...txt(34, 800, '#8A5A2A')}}>Music</div>
      </Rise>
      <Rise a={2} box={[70, 935, 940, 490]} style={{borderRadius: 48, background: '#18232C', border: 0, display: 'flex', alignItems: 'center', padding: '20px 60px 0'}}>{fader('Voice', mix(0.45, 0.88, glide(f, ba)), C.cyan, 0)}{fader('Music', mix(0.85, 0.34, duck), ORANGE, 1)}{fader('Effects', mix(0.2, 0.5, glide(f, ba + 8)), '#2BD5B4', 2)}</Rise>
      <Note />
    </AbsoluteFill>
  );
};

/** 10. Stage four: captions and graphics still speak on mute. */
export const Mute: React.FC = () => {
  const f = useCurrentFrame();
  const [ca, gr, ms, ev, mu] = [at(9, 'captions'), at(9, 'graphics'), at(9, 'message'), at(9, 'even'), at(9, 'mute')];
  const w = ['Start', 'where', 'you are'];
  const k = f < gr ? 0 : f < ms + 6 ? 1 : f < mu + 8 ? 2 : Math.floor((f - mu) / 12) % 3;
  return (
    <AbsoluteFill>
      <World i={9} />
      <Heads out top={118} size={165} mark={2} items={[['we add', 'Captions', 0, ca], ['and', 'Graphics', at(9, 'and', 1), gr], ['so it works even', 'On mute', at(9, 'works'), mu]]} />
      <Rise a={-4} box={[210, 430, 660, 1010]} style={{borderRadius: 60, overflow: 'hidden', border: '8px solid #fff', boxShadow: '0 50px 110px rgba(60,35,15,.35)'}}>
        <Clip w={644} h={994} t={f} shot="mid" push={0.0008 * f}><div style={{position: 'absolute', inset: 0, background: 'linear-gradient(transparent 55%, rgba(10,20,30,.55))'}} />
          {f >= gr ? <><div style={{position: 'absolute', left: 34, top: 36, scale: String(snap(f, gr))}}><Badge size={110} /></div><Lower p={glide(f, gr + 3)} bottom={270} s={1.1} /></> : null}
          {f >= ca - 2 ? <div style={{position: 'absolute', inset: 0, opacity: lin(f, ca - 2, ca + 2), scale: String(0.8 + 0.2 * snap(f, ca - 2))}}><Caption words={w} on={k} size={53} bottom={130} /></div> : null}
        </Clip>
      </Rise>
      {f >= ev - 4 ? <div style={{...center, position: 'absolute', left: 760, top: 480, width: 220, height: 220, borderRadius: 220, background: C.night, border: '8px solid #fff', boxSizing: 'border-box', scale: String(snap(f, ev - 4)), boxShadow: '0 24px 60px rgba(0,0,0,.35)'}}><svg width="130" height="130" viewBox="0 0 100 100" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 38 H30 L52 18 V82 L30 62 H12 Z" fill="#fff" /><path d="M68 38 L92 62 M92 38 L68 62" stroke={C.cyan} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tw(f, mu - 6, mu + 4)} /></svg></div> : null}
      <Note />
    </AbsoluteFill>
  );
};

/** 11. SCRIPT scene 5: Summit's long, unedited footage. */
export const Before: React.FC = () => {
  const f = useCurrentFrame();
  const [su, lo, un] = [at(10, 'summit'), at(10, 'long'), at(10, 'unedited')];
  const strip = (row: number) => <div key={row} style={{position: 'absolute', left: -60, top: 640 + row * 262, display: 'flex', gap: 14, padding: '30px 0', background: '#1A2129', translate: `${row % 2 ? -900 + f * 3.4 : -f * 3.4}px 0`, rotate: `${[-2.5, 1.5, -1.5][row]}deg`, boxShadow: '0 24px 60px rgba(0,0,0,.3)', opacity: lin(f, su - 8 + row * 5, su + row * 5)}}>{Array.from({length: 11}, (_, i) => <Clip key={i} w={250} h={170} t={f * 0.5 + i * 11} raw shot={(['wide', 'room', 'wide', 'low'] as Shot[])[(i + row) % 4]} dim={[0, 0.3, -0.2, 0.15][(i * 3 + row) % 4]} style={{flexShrink: 0, borderRadius: 14}} />)}</div>;
  const mins = Math.floor(42 * tw(f, lo - 6, un + 40));
  return (
    <AbsoluteFill>
      <World i={10} />
      <Heads out top={118} size={155} items={[['imagine', 'Summit Fitness', 0, su], ['with footage that is', 'Long', at(10, 'with'), lo], ['and', 'Unedited', un - 3, un]]} />
      {[0, 1, 2].map(strip)}
      <Rise a={-4} box={[90, 440, 900, 160]} style={{borderRadius: 80, background: INK, border: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 54px 0 44px', zIndex: 4}}><span style={{display: 'flex', alignItems: 'center', gap: 24, ...txt(50, 900, '#fff')}}><Peak size={96} />Summit Fitness Club</span><span style={{...txt(50, 900, ORANGE)}}>{mins}:00</span></Rise>
      <div style={{position: 'absolute', right: 50, top: 576, rotate: '6deg', zIndex: 5}}><Pill at={un} tone="bad" size={50}>Before</Pill></div>
      <Note />
    </AbsoluteFill>
  );
};

/** 12. SCRIPT scene 5: the finished reel, in four parts. */
export const After: React.FC = () => {
  const f = useCurrentFrame();
  const a = [at(11, 'concise'), at(11, 'engaging'), at(11, 'clear'), at(11, 'branded')];
  const vi = at(11, 'visit');
  const k = f >= a[3] - 2 ? 3 : f >= a[2] - 2 ? 2 : f >= a[1] - 2 ? 1 : 0;
  const n = f - a[k];
  const sh: Shot = k === 2 ? 'face' : Math.floor(Math.max(0, n) / 13) % 2 ? 'low' : 'mid';
  return (
    <AbsoluteFill>
      <World i={11} />
      <Heads out top={118} size={155} mark={3} items={[['now picture a concise', 'Introduction', 0, at(11, 'introduction')], ['engaging', 'Training shots', a[1] - 3, at(11, 'training')], ['with clear', 'Captions', a[2] - 3, at(11, 'captions')], ['and a branded', 'Invitation', at(11, 'and'), at(11, 'invitation')]]} />
      <Rise a={-4} box={[70, 430, 560, 1000]} from={[-300, 0]} style={{borderRadius: 70, background: '#02090F', border: 0, padding: 16, boxShadow: '0 0 90px rgba(0,200,255,.4)'}}>
        <div style={{position: 'relative', width: 528, height: 968, borderRadius: 56, overflow: 'hidden'}}>
          {k === 0 ? <div style={{...center, flexDirection: 'column', gap: 34, width: '100%', height: '100%', background: `linear-gradient(${ORANGE}, #FFB56B)`}}><div style={{scale: String(snap(f, 2)), translate: `0 ${Math.sin(f / 12) * 6}px`}}><Peak size={290} c={INK} /></div><div style={{...big, fontSize: 92, color: INK, textAlign: 'center', opacity: lin(f, 8, 14)}}>Summit<br />Fitness</div></div>
            : k < 3 ? <Clip w={528} h={968} t={f} shot={sh} push={0.0025 * (Math.max(0, n) % 13)}><div style={{position: 'absolute', inset: 0, background: 'linear-gradient(transparent 55%, rgba(10,20,30,.55))'}} /><div style={{position: 'absolute', left: 26, top: 28}}><Badge size={80} /></div>{k === 2 ? <Caption words={['Start', 'where', 'you are']} on={Math.floor(Math.max(0, n) / 8) % 3} size={43} bottom={150} /> : <Lower p={glide(f, a[1] + 6)} bottom={190} s={0.95} />}</Clip>
            : <div style={{...center, flexDirection: 'column', gap: 40, width: '100%', height: '100%', background: PINE, textAlign: 'center'}}><Peak size={220} /><div style={{fontFamily: serif, fontStyle: 'italic', fontWeight: 600, fontSize: 84, lineHeight: 1.05, color: '#fff'}}>Come and<br />visit us</div><div style={{...center, height: 116, padding: '0 46px', borderRadius: 70, background: ORANGE, ...txt(46, 900, INK), scale: String(snap(f, vi - 4) * (1 + 0.03 * Math.sin(f / 5)))}}>Book a tour</div></div>}
          <div style={{position: 'absolute', left: 24, right: 24, bottom: 26, display: 'flex', gap: 10}}>{a.map((x, i) => <div key={x} style={{flex: 1, height: 12, borderRadius: 12, background: 'rgba(255,255,255,.4)'}}><div style={{height: 12, borderRadius: 12, background: '#fff', width: `${lin(f, i ? x : 0, i < 3 ? a[i + 1] : x + 60) * 100}%`}} /></div>)}</div>
        </div>
      </Rise>
      {[['Intro', 'short'], ['Shots', 'engaging'], ['Captions', 'clear'], ['Invitation', 'branded']].map(([l, d], i) => { const on = f >= a[i]; return <Rise key={l} a={2 + i * 3} box={[660, 440 + i * 250, 360, 226]} from={[260, 0]} style={{borderRadius: 44, borderWidth: 6, borderColor: on ? C.blue : C.grey, padding: '30px 32px', background: on ? '#fff' : 'rgba(255,255,255,.75)', scale: String(1 + 0.05 * Math.sin(Math.PI * lin(f, a[i], a[i] + 10)))}}><div style={txt(54, 900, on ? C.navy : '#8FA3B5')}>{l}</div><div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 18, ...txt(40, 700, on ? C.slate : '#A9B8C5')}}>{d}{on ? <Tick size={66} on={snap(f, a[i] + 2)} /> : null}</div></Rise>; })}
      <div style={{position: 'absolute', left: 40, top: 404, rotate: '-6deg', zIndex: 5}}><Pill at={vi + 6} tone="good" size={50}>After</Pill></div>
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
      <Heads dark top={620} size={150} mark={2} items={[["don't just show your", 'Business', 0, at(12, 'business')], ['tell its story', 'Beautifully', at(12, 'tell') - 3, at(12, 'beautifully')], ['tell a story', 'Worth watching', at(12, 'comment') - 8, at(12, 'comment') + 2]]} />
      <CommentBox word="VIDEO" from={at(12, 'comment')} typeAt={at(12, 'video')} />
    </AbsoluteFill>
  );
};
