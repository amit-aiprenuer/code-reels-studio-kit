import React from 'react';
import {center, fontFamily} from '../../kit/theme';
import {serif} from '../../kit/motion';

/** Original artwork and pages for Harbour Dental Studio, a fictional clinic. Every screen is drawn at 390 x 800. */
export const D = {sea: '#0E4B5A', aqua: '#2BB3B1', mist: '#E3F4F3', sand: '#FFF4E6', coral: '#FF6B4A', ink: '#12303A'};
const TIMES = '"Times New Roman", serif';
const full: React.CSSProperties = {position: 'absolute', inset: 0};
const t = (size: number, weight = 700, color = D.ink): React.CSSProperties => ({fontFamily, fontSize: size, fontWeight: weight, color, lineHeight: 1.2, letterSpacing: '-0.01em'});

/** Phone whose screen is 390 x 800 before scaling. x is the centre, y the top. */
export const Phone: React.FC<{x?: number; y?: number; k?: number; children: React.ReactNode; clock?: string; style?: React.CSSProperties}> = ({x = 540, y = 452, k = 1.24, children, clock = '9:14', style}) => (
  <div style={{position: 'absolute', left: x - 195 * k, top: y, width: 390 * k, height: 800 * k, ...style}}>
    <div style={{position: 'absolute', width: 390, height: 800, scale: String(k), transformOrigin: '0 0', borderRadius: 48, overflow: 'hidden', background: '#fff', boxShadow: '0 0 0 10px #101C28, 0 0 0 12px #5B6B7A, 0 40px 80px rgba(0,0,0,.4)'}}>
      {children}
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 40, ...t(17, 800), display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 30px', background: 'rgba(255,255,255,.92)'}}><span>{clock}</span><span style={{width: 96, height: 24, borderRadius: 20, background: '#101C28'}} /><span style={{width: 28, height: 13, borderRadius: 4, border: `2px solid ${D.ink}`}} /></div>
    </div>
  </div>
);

export const Tooth: React.FC<{size: number; ache?: number}> = ({size, ache = 0}) => (
  <svg width={size} height={size} viewBox="0 0 200 200" style={{overflow: 'visible'}}>
    <path d="M100 38 C78 20 34 20 28 66 C24 98 42 112 46 142 C50 176 60 188 72 184 C86 178 82 132 100 132 C118 132 114 178 128 184 C140 188 150 176 154 142 C158 112 176 98 172 66 C166 20 122 20 100 38 Z" fill="#F7FBFC" stroke="#BFD3DA" strokeWidth="5" />
    <path d="M50 60 C54 44 68 40 78 42" stroke="#fff" strokeWidth="10" strokeLinecap="round" fill="none" />
    <circle cx="136" cy="70" r={26 + ache * 8} fill="#FF5A3C" opacity={0.25 + 0.35 * ache} /><path d="M136 44 L126 64 L142 72 L130 94" fill="none" stroke="#D92D20" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);
export const Mark: React.FC<{size: number; c?: string}> = ({size, c = D.aqua}) => <svg width={size} height={size} viewBox="0 0 40 40"><rect width="40" height="40" rx="12" fill={c} /><path d="M20 12 C15 8 8 9 9 18 C10 23 12 25 13 31 C15 34 17 27 20 26 C23 27 25 34 27 31 C28 25 30 23 31 18 C32 9 25 8 20 12 Z" fill="#fff" /></svg>;

export const NAMES = ['Harbour Dental Studio', 'Northside Dental', 'Elm Street Dental'];
export const Search: React.FC<{typed?: string; press?: number; p?: number; dim?: number}> = ({typed = 'dentist near me', press = -1, p = 0, dim = -1}) => (
  <div style={{...full, background: '#F2F6F8', padding: '58px 18px'}}>
    <div style={{height: 58, borderRadius: 30, background: '#fff', border: '2px solid #D3DEE5', display: 'flex', alignItems: 'center', padding: '0 22px', ...t(22, 700), boxSizing: 'border-box'}}>{typed}<span style={{width: 3, height: 26, background: '#0099FF', marginLeft: 3}} /></div>
    {typed.length > 13 ? NAMES.map((n, i) => (
      <div key={n} style={{marginTop: 18, borderRadius: 22, background: press === i ? '#D5ECFF' : '#fff', padding: '22px 20px', opacity: dim === i ? 0.4 : 1, scale: String(press === i ? 1 - 0.05 * Math.sin(Math.PI * p) : 1)}}>
        <div style={{display: 'flex', gap: 12, alignItems: 'center'}}><Mark size={40} c={['#2BB3B1', '#7C6BE8', '#E58A2B'][i]} /><div style={t(23, 800)}>{n}</div></div>
        <div style={{height: 10, width: '88%', borderRadius: 9, background: '#DCE6EB', marginTop: 16}} /><div style={{height: 10, width: '60%', borderRadius: 9, background: '#DCE6EB', marginTop: 10}} />
      </div>
    )) : null}
  </div>
);

export const Loading: React.FC<{turn: number; bar: number}> = ({turn, bar}) => (
  <div style={{...full, background: '#fff', ...center}}>
    <div style={{position: 'absolute', top: 40, left: 0, height: 6, width: `${bar * 100}%`, background: '#0099FF'}} />
    <svg width="110" height="110" viewBox="0 0 100 100" style={{rotate: `${turn}deg`}}><circle cx="50" cy="50" r="40" fill="none" stroke="#DCE4EC" strokeWidth="10" /><path d="M50 10 A40 40 0 0 1 90 50" fill="none" stroke="#62758A" strokeWidth="10" strokeLinecap="round" /></svg>
  </div>
);

/** A desktop page squeezed onto a phone: tiny text, hidden menu, no way to book at night. */
const Tiny: React.FC<{n: number}> = ({n}) => <div style={{fontFamily: TIMES, fontSize: 6.2, lineHeight: 1.25, color: '#333'}}>{'Welcome to our web site. Our office offers many kinds of dental services for the whole family. Please read all of the information on this page before you contact the office. '.repeat(n)}</div>;
export const OldSite: React.FC = () => (
  <div style={{...full, top: 40, background: '#D8CFB0'}}>
    <div style={{height: 74, background: 'linear-gradient(#2B4C9B, #142A63)', color: '#FFE27A', fontFamily: TIMES, fontWeight: 700, fontSize: 21, ...center, borderBottom: '4px ridge #C9A227'}}>Harbour Dental Studio</div>
    <div style={{position: 'absolute', right: 6, top: 5, fontSize: 9, color: '#7E95CF', fontFamily: TIMES}}>≡ menu</div>
    <div style={{background: '#B22222', color: '#fff', fontFamily: TIMES, fontSize: 9, padding: 3, textAlign: 'center'}}>*** Welcome to our new web site! Best viewed on a desktop computer ***</div>
    <div style={{display: 'flex', gap: 6, padding: 6}}>
      <div style={{width: 74, background: '#C2B78F', border: '2px outset #EFE7C8', padding: 4, boxSizing: 'border-box', height: 560}}>{['Home', 'About us', 'Our office', 'Links', 'News 2009', 'Policies', 'Fax form'].map((x) => <div key={x} style={{fontFamily: TIMES, fontSize: 9, color: '#0000CC', textDecoration: 'underline', marginBottom: 6}}>{x}</div>)}</div>
      <div style={{flex: 1, background: '#FFFDF3', border: '1px solid #A79B6E', padding: 6, height: 560, boxSizing: 'border-box', overflow: 'hidden'}}>
        <div style={{fontFamily: TIMES, fontSize: 12, fontWeight: 700, color: '#142A63', marginBottom: 4}}>About our dental office</div>
        <Tiny n={12} />
        <div style={{display: 'flex', gap: 6, margin: '8px 0'}}><div style={{width: 120, height: 70, background: '#BFC7CC', border: '2px inset #EEE', ...center, fontFamily: TIMES, fontSize: 9, color: '#555'}}>image not found</div><div style={{flex: 1}}><Tiny n={2} /></div></div>
        <Tiny n={16} />
        <div style={{fontFamily: TIMES, fontSize: 8, color: '#777', marginTop: 10, textAlign: 'center'}}>To book, call the office Monday to Friday, 9 to 5.</div>
      </div>
    </div>
    <div style={{fontFamily: TIMES, fontSize: 8, textAlign: 'center', color: '#555'}}>Last updated 2009</div>
  </div>
);

export const Harbour: React.FC<{w: number | string; h: number}> = ({w, h}) => (
  <svg width={w} height={h} viewBox="0 0 390 230" preserveAspectRatio="xMidYMid slice" style={{display: 'block'}}>
    <rect width="390" height="230" fill="#BFE8E6" /><circle cx="306" cy="62" r="30" fill="#FFD27A" />
    <path d="M0 150 L70 96 L130 140 L200 84 L290 150 L390 110 V230 H0 Z" fill="#7CC7C5" />
    <rect x="58" y="92" width="150" height="98" rx="8" fill="#fff" /><path d="M46 96 L133 48 L220 96 Z" fill={D.coral} /><rect x="116" y="134" width="36" height="56" rx="5" fill={D.sea} /><rect x="74" y="116" width="30" height="30" rx="5" fill="#9ADAD8" /><rect x="164" y="116" width="30" height="30" rx="5" fill="#9ADAD8" />
    <g transform="translate(115 62) scale(.9)"><Mark size={36} /></g>
    <rect y="188" width="390" height="42" fill={D.aqua} /><path d="M0 200 Q24 190 48 200 T96 200 T144 200 T192 200 T240 200 T288 200 T336 200 T390 200" stroke="#fff" strokeWidth="4" fill="none" opacity=".6" />
    <path d="M262 184 H344 L330 204 H276 Z" fill="#fff" /><path d="M302 180 V112 L338 172 Z" fill={D.coral} /><path d="M298 180 V126 L272 172 Z" fill="#fff" />
  </svg>
);
export const ANSWERS: [string, string, string][] = [
  ['What we do', 'Check-ups, fillings, toothache care', 'M4 12 L10 18 L20 6'],
  ['Where we are', '12 Harbour Street', 'M12 22 C4 13 4 11 4 9 A8 8 0 0 1 20 9 C20 11 20 13 12 22 Z M12 9 V9.1'],
  ['When we’re open', 'Monday to Saturday, 8 to 6', 'M12 3 A9 9 0 1 1 11.9 3 M12 7 V12 L16 14'],
];
export const Icon: React.FC<{d: string; size: number; c?: string}> = ({d, size, c = D.aqua}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink: 0}}><path d={d} /></svg>;
export const Cta: React.FC<{p?: number; children?: React.ReactNode}> = ({p = 0, children = 'Request a visit'}) => <div style={{...center, height: 70, borderRadius: 36, background: D.coral, ...t(26, 800, '#fff'), scale: String(1 - 0.08 * Math.sin(Math.PI * p)), boxShadow: '0 12px 24px rgba(255,107,74,.35)'}}>{children}</div>;

/** The new site. load 0..1 fills a skeleton; mode changes the layout for wider screens. */
export const NewSite: React.FC<{load?: number; mode?: 'phone' | 'tablet' | 'desktop'; press?: number; rows?: number; wire?: number}> = ({load = 1, mode = 'phone', press = 0, rows = 3, wire = 0}) => {
  const ph = mode === 'phone';
  const show = (from: number, node: React.ReactNode, h?: number) => <div style={{position: 'relative', height: h}}><div style={{opacity: Math.max(0, Math.min(1, (load - from) * 5))}}>{node}</div>{load < from + 0.2 ? <div style={{...full, borderRadius: 14, background: '#DDE8EC', opacity: 1 - Math.max(0, (load - from) * 5)}} /> : null}</div>;
  const chips = <div style={{display: 'flex', gap: 8}}>{['Services', 'Prices', 'Visit us'].map((x) => <span key={x} style={{padding: '8px 14px', borderRadius: 20, background: D.mist, ...t(ph ? 17 : 19, 700, D.sea), whiteSpace: 'nowrap'}}>{x}</span>)}</div>;
  const head = <div style={{...t(ph ? 34 : 46, 600, D.sea), fontFamily: serif, fontStyle: 'italic', lineHeight: 1.08}}>Gentle dental care by the harbour</div>;
  const list = <div style={{display: 'flex', flexDirection: mode === 'desktop' ? 'row' : 'column', gap: ph ? 9 : 14}}>{ANSWERS.slice(0, rows).map(([a, b, d]) => <div key={a} style={{flex: 1, display: 'flex', gap: 12, alignItems: 'center', background: '#F4FAFA', borderRadius: 16, padding: '9px 14px'}}><Icon d={d} size={30} /><div><div style={t(14, 700, '#5A7680')}>{a}</div><div style={t(ph ? 17 : 18, 800)}>{b}</div></div></div>)}</div>;
  return (
    <div style={{...full, background: '#fff', paddingTop: ph ? 40 : 0, filter: wire ? `grayscale(${wire})` : undefined}}>
      <div style={{padding: ph ? '12px 18px' : '18px 28px', display: 'flex', flexDirection: ph ? 'column' : 'row', justifyContent: 'space-between', gap: 12}}><div style={{display: 'flex', gap: 10, alignItems: 'center', ...t(20, 800, D.sea), whiteSpace: 'nowrap'}}><Mark size={36} />Harbour Dental Studio</div>{chips}</div>
      {ph ? (
        <>{show(0.2, <Harbour w="100%" h={208} />, 208)}
          <div style={{padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 14}}>{show(0, head)}{show(0.5, list)}</div>
          <div style={{position: 'absolute', left: 18, right: 18, bottom: 26}}><Cta p={press} /></div></>
      ) : (
        <div style={{padding: '4px 28px', display: 'flex', flexDirection: 'column', gap: 22}}>
          <div style={{display: 'flex', gap: 26, alignItems: 'center'}}><div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 22}}>{head}<div style={{width: 250}}><Cta /></div></div><div style={{flex: mode === 'desktop' ? 1.2 : 1, borderRadius: 24, overflow: 'hidden'}}><Harbour w="100%" h={mode === 'desktop' ? 290 : 270} /></div></div>
          {list}
        </div>
      )}
    </div>
  );
};

/** Appointment request. picked: 0 nothing, 1 reason and time chosen. */
export const Form: React.FC<{picked?: number; press?: number}> = ({picked = 0, press = 0}) => {
  const chip = (x: string, on: boolean) => <span key={x} style={{padding: '13px 18px', borderRadius: 24, border: `2px solid ${on ? D.aqua : '#CFDDE2'}`, background: on ? D.aqua : '#fff', ...t(20, 800, on ? '#fff' : D.ink), whiteSpace: 'nowrap'}}>{x}</span>;
  return (
    <div style={{...full, background: '#fff', padding: '66px 22px', display: 'flex', flexDirection: 'column', gap: 16}}>
      <div style={{...t(34, 600, D.sea), fontFamily: serif, fontStyle: 'italic'}}>Request a visit</div>
      <div style={t(19, 700, '#5A7680')}>What do you need?</div>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 10}}>{chip('Toothache', picked > 0)}{chip('Check-up', false)}{chip('Cleaning', false)}</div>
      <div style={t(19, 700, '#5A7680')}>Best time</div>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 10}}>{chip('Tomorrow, 8:30', picked > 0)}{chip('Tomorrow, noon', false)}</div>
      <div style={t(19, 700, '#5A7680')}>Your details</div>
      <div style={{border: '2px solid #CFDDE2', borderRadius: 18, padding: '15px 18px', ...t(20, 700)}}>Sam (sample name)</div>
      <div style={{border: '2px solid #CFDDE2', borderRadius: 18, padding: '15px 18px', ...t(20, 700)}}>Phone number saved</div>
      <div style={{position: 'absolute', left: 22, right: 22, bottom: 30}}><Cta p={press}>Send request</Cta></div>
    </div>
  );
};
export const Sent: React.FC<{p: number}> = ({p}) => (
  <div style={{...full, background: D.mist, ...center, flexDirection: 'column', gap: 24, textAlign: 'center', padding: 30}}>
    <div style={{...center, width: 170, height: 170, borderRadius: 100, background: D.aqua, scale: String(p)}}><Icon d="M4 12 L10 18 L20 6" size={100} c="#fff" /></div>
    <div style={{...t(40, 600, D.sea), fontFamily: serif, fontStyle: 'italic'}}>Request sent</div>
    <div style={t(24, 700)}>Toothache<br />Tomorrow, 8:30</div>
    <div style={t(20, 700, '#5A7680')}>The clinic will confirm with you in the morning.</div>
  </div>
);
