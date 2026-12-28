import {loadFont as loadCap} from '@remotion/google-fonts/Caprasimo';
import {loadFont as loadLob} from '@remotion/google-fonts/Lobster';
import {loadFont as loadOsw} from '@remotion/google-fonts/Oswald';
import React, {useId} from 'react';
import {C, center, fontFamily} from '../../kit/theme';

// Brew & Bean is a fictional coffee shop. Everything here is original artwork.
export const CAP = loadCap('normal', {weights: ['400'], subsets: ['latin']}).fontFamily;
export const LOB = loadLob('normal', {weights: ['400'], subsets: ['latin']}).fontFamily;
export const OSW = loadOsw('normal', {weights: ['700'], subsets: ['latin']}).fontFamily;
export const B = {plum: '#3A1D3F', plum2: '#55305B', gold: '#F4A63A', milk: '#FFF4E0', rose: '#E8785A'};

/** Two stacked coffee beans on a stem: a "B". */
export const MarkShape: React.FC<{fg: string; bg: string}> = ({fg, bg}) => (
  <g>
    <rect x="8" y="6" width="17" height="108" rx="8.5" fill={fg} />
    <ellipse cx="51" cy="33" rx="31" ry="25" fill={fg} />
    <ellipse cx="55" cy="86" rx="36" ry="28" fill={fg} />
    <path d="M29 36 C42 22, 60 46, 76 30" stroke={bg} strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M29 90 C46 73, 66 101, 85 82" stroke={bg} strokeWidth="6" fill="none" strokeLinecap="round" />
  </g>
);
export const Mark: React.FC<{h: number; fg?: string; bg?: string}> = ({h, fg = B.plum, bg = B.milk}) => (
  <svg height={h} width={h * 0.8} viewBox="0 0 96 120" style={{display: 'block'}}>
    <MarkShape fg={fg} bg={bg} />
  </svg>
);

/** Takeaway cup. `spin` is the turntable angle in degrees (0 = logo facing us). */
export const Cup: React.FC<{h: number; branded: boolean; spin?: number}> = ({h, branded, spin = 0}) => {
  const id = useId().replace(/:/g, '');
  const body = 'M40 84 L260 84 L234 424 Q232 438 218 438 L82 438 Q68 438 66 424 Z';
  const wrap = (deg: number) => {
    const r = ((deg + spin) * Math.PI) / 180;
    return {x: 150 + Math.sin(r) * 100, sx: Math.cos(r)};
  };
  const m = wrap(0);
  const seam = wrap(150);
  return (
    <svg height={h} width={(h * 300) / 446} viewBox="0 0 300 446" style={{display: 'block', overflow: 'visible'}}>
      <defs>
        <clipPath id={`b${id}`}>
          <path d={body} />
        </clipPath>
        <linearGradient id={`s${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#061423" stopOpacity="0.26" />
          <stop offset="0.28" stopColor="#fff" stopOpacity="0.2" />
          <stop offset="0.6" stopColor="#061423" stopOpacity="0" />
          <stop offset="1" stopColor="#061423" stopOpacity="0.32" />
        </linearGradient>
      </defs>
      <ellipse cx="150" cy="438" rx="112" ry="12" fill="#061423" opacity="0.22" />
      <path d={body} fill={branded ? B.milk : '#FFFFFF'} />
      <g clipPath={`url(#b${id})`}>
        {branded ? (
          <>
            <path d="M0 336 Q38 312 76 336 T152 336 T228 336 T304 336 V446 H0 Z" fill={B.gold} />
            <path d="M0 372 Q38 348 76 372 T152 372 T228 372 T304 372 V446 H0 Z" fill={B.rose} />
            {m.sx > 0.02 ? (
              <g transform={`translate(${m.x} 0) scale(${m.sx} 1)`}>
                <g transform="translate(-45 122) scale(0.98)">
                  <MarkShape fg={B.plum} bg={B.milk} />
                </g>
                <text y="282" textAnchor="middle" fontFamily={CAP} fontSize="24" fill={B.plum}>
                  Brew &amp; Bean
                </text>
              </g>
            ) : null}
          </>
        ) : null}
        {seam.sx > 0 ? <rect x={seam.x} y="84" width="2.5" height="360" fill="#061423" opacity="0.14" /> : null}
        <rect width="300" height="446" fill={`url(#s${id})`} />
      </g>
      <rect x="28" y="50" width="244" height="40" rx="13" fill={branded ? B.plum2 : '#EDF1F5'} />
      <rect x="50" y="18" width="200" height="38" rx="14" fill={branded ? B.plum2 : '#F7F9FB'} />
      <rect x="28" y="50" width="244" height="40" rx="13" fill={`url(#s${id})`} />
      <rect x="50" y="18" width="200" height="38" rx="14" fill={`url(#s${id})`} />
    </svg>
  );
};

export const Menu: React.FC<{after: boolean; w?: number}> = ({after, w = 270}) => {
  const items = ['Flat white', 'Latte', 'Filter', 'Mocha'];
  return (
    <div style={{width: w, height: w * 1.5, borderRadius: after ? 18 : 4, overflow: 'hidden', background: after ? B.milk : '#F3F6D8', border: after ? 'none' : '5px double #3C7A3A', boxShadow: '0 20px 44px rgba(6,20,35,.24)'}}>
      <div style={{...center, height: '32%', background: after ? B.plum : 'transparent'}}>
        {after ? <Mark h={w * 0.34} fg={B.gold} bg={B.plum} /> : <span style={{fontFamily: 'Times New Roman, serif', fontSize: w * 0.2, color: '#3C7A3A', textDecoration: 'underline'}}>MENU</span>}
      </div>
      <div style={{padding: `${w * 0.07}px ${w * 0.1}px`}}>
        {items.map((x, i) => (
          <div key={x} style={{fontFamily: after ? CAP : i % 2 ? OSW : 'Courier New, monospace', fontWeight: after ? 400 : 700, textAlign: after ? 'left' : i % 2 ? 'right' : 'center', color: after ? B.plum : ['#B3261E', '#1D4ED8', '#222', '#7A4B00'][i], fontSize: w * 0.12, lineHeight: 1.75}}>{x}</div>
        ))}
      </div>
    </div>
  );
};

export const Bag: React.FC<{after: boolean; w?: number}> = ({after, w = 300}) => (
  <svg width={w} height={w * 1.3} viewBox="0 0 300 390" style={{display: 'block', overflow: 'visible', filter: 'drop-shadow(0 20px 26px rgba(6,20,35,.24))'}}>
    <path d="M20 40 L280 40 L280 380 Q280 390 270 390 L30 390 Q20 390 20 380 Z" fill={after ? B.plum : '#C89F6D'} />
    <path d="M20 40 L32 20 L268 20 L280 40 Z" fill={after ? B.plum2 : '#A98050'} />
    <path d="M280 40 L280 390 L248 390 L258 40 Z" fill="#061423" opacity="0.13" />
    {after ? (
      <>
        <g transform="translate(92 92) scale(1.15)"><MarkShape fg={B.gold} bg={B.plum} /></g>
        <text x="142" y="292" textAnchor="middle" fontFamily={CAP} fontSize="32" fill={B.milk}>Brew &amp; Bean</text>
        <rect x="20" y="334" width="260" height="26" fill={B.rose} />
      </>
    ) : (
      <g transform="rotate(-7 150 200)">
        <text x="142" y="190" textAnchor="middle" fontFamily={OSW} fontWeight="700" fontSize="62" fill="#1D4ED8">BREW N</text>
        <text x="142" y="256" textAnchor="middle" fontFamily={OSW} fontWeight="700" fontSize="62" fill="#1D4ED8">BEAN!!</text>
      </g>
    )}
  </svg>
);

export const Phone: React.FC<{after: boolean; w?: number}> = ({after, w = 262}) => {
  const old = ['#F472B6', '#9CA3AF', '#84CC16', '#1D4ED8', '#FDE047', '#7F1D1D'];
  const neu = [B.plum, B.gold, B.milk, B.rose, B.milk, B.plum2];
  return (
    <div style={{width: w, height: w * 1.72, borderRadius: w * 0.14, background: C.night, padding: w * 0.036, boxShadow: '0 24px 50px rgba(6,20,35,.3)'}}>
      <div style={{width: '100%', height: '100%', borderRadius: w * 0.11, overflow: 'hidden', background: C.white, display: 'flex', flexDirection: 'column'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: w * 0.05, padding: `${w * 0.1}px ${w * 0.07}px ${w * 0.06}px`}}>
          <div style={{...center, width: w * 0.27, height: w * 0.27, flex: 'none', borderRadius: 999, background: after ? B.plum : '#CBD5E1', fontFamily: 'Times New Roman, serif', fontSize: w * 0.15, color: '#475569'}}>
            {after ? <Mark h={w * 0.17} fg={B.gold} bg={B.plum} /> : '?'}
          </div>
          <div style={{fontFamily: after ? CAP : 'Courier New, monospace', fontSize: w * (after ? 0.105 : 0.088), lineHeight: 1.1, color: after ? B.plum : '#334155'}}>{after ? 'Brew & Bean' : 'brewnbean coffee1'}</div>
        </div>
        <div style={{flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: after ? w * 0.02 : 0}}>
          {(after ? neu : old).map((c, i) => (
            <div key={i} style={{...center, background: c, fontFamily: [LOB, OSW, 'Times New Roman, serif'][i % 3], fontSize: w * 0.12, color: i % 2 ? '#fff' : '#111'}}>
              {after ? i % 3 === 0 ? <Mark h={w * 0.2} fg={i ? B.plum : B.gold} bg={c} /> : i % 3 === 1 ? <Cup h={w * 0.27} branded /> : <Bean s={w * 0.19} fg={i === 2 ? B.rose : B.gold} bg={c} /> : ['sale', 'OPEN', 'hi!', 'NEW', 'cafe', 'yum'][i]}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const Bean: React.FC<{s: number; fg: string; bg: string}> = ({s, fg, bg}) => (
  <svg width={s} height={s} viewBox="0 0 60 60" style={{display: 'block', rotate: '-32deg'}}>
    <ellipse cx="30" cy="30" rx="28" ry="21" fill={fg} />
    <path d="M4 32 C20 18, 38 44, 56 27" stroke={bg} strokeWidth="5" fill="none" strokeLinecap="round" />
  </svg>
);

/** Shop front without its sign, drawn at 1080 x 640. */
export const Facade: React.FC<{after: boolean}> = ({after}) => {
  const wall = after ? B.plum : '#B9BDB4';
  const trim = after ? B.plum2 : '#8F948A';
  const stripes = Array.from({length: 12}, (_, i) => i);
  return (
    <svg width="1080" height="640" viewBox="0 0 1080 640" style={{display: 'block'}}>
      <rect width="1080" height="640" fill={after ? '#FBDDAE' : '#D5DADF'} />
      <rect y="586" width="1080" height="54" fill={after ? '#C98F55' : '#9AA1A8'} />
      <rect x="80" y="30" width="920" height="560" fill={wall} />
      <rect x="62" y="16" width="956" height="26" rx="4" fill={trim} />
      {after ? null : [[130, 480, 60], [900, 130, 44], [560, 520, 50]].map(([x, y, r]) => <ellipse key={x} cx={x} cy={y} rx={r} ry={r * 0.5} fill="#A3A89D" />)}
      <rect x="130" y="270" width="500" height="260" rx={after ? 14 : 0} fill={after ? '#FFE3AE' : '#7E97A6'} stroke={after ? B.milk : '#6B7280'} strokeWidth="12" />
      {after ? (
        <>
          <rect x="136" y="440" width="488" height="12" fill={B.plum2} />
          {[190, 270, 350, 430, 510].map((x, i) => (
            <g key={x} transform={`translate(${x} 372) scale(0.155)`}>
              <path d="M40 84 L260 84 L234 438 L66 438 Z" fill={i % 2 ? B.rose : B.milk} />
              <rect x="28" y="40" width="244" height="50" rx="13" fill={B.plum} />
            </g>
          ))}
          {[250, 380, 510].map((x) => (
            <g key={x}>
              <path d={`M${x} 276 V318`} stroke={B.plum} strokeWidth="4" />
              <path d={`M${x - 26} 344 Q${x} 296 ${x + 26} 344 Z`} fill={B.gold} />
            </g>
          ))}
        </>
      ) : (
        <>
          <path d="M160 510 L300 290 M210 520 L340 320" stroke="#fff" strokeWidth="9" opacity="0.25" />
          <g transform="rotate(-8 430 400)">
            <rect x="350" y="350" width="170" height="104" fill="#FEF08A" />
            <text x="435" y="418" textAnchor="middle" fontFamily="Courier New, monospace" fontWeight="700" fontSize="44" fill="#B3261E">open</text>
          </g>
          <rect x="545" y="300" width="70" height="90" fill="#F472B6" transform="rotate(6 580 345)" />
        </>
      )}
      <rect x="710" y="270" width="210" height="318" rx={after ? 14 : 0} fill={after ? B.rose : '#3E6FA3'} />
      <rect x="742" y="304" width="146" height="150" rx={after ? 73 : 0} fill={after ? '#FFE3AE' : '#A9BECB'} />
      <circle cx="888" cy="500" r="10" fill={after ? B.milk : '#D1D5DB'} />
      <g transform={after ? undefined : 'rotate(1.6 540 230)'}>
        {stripes.map((i) => {
          const x = 100 + i * 73.4;
          return <path key={i} d={`M${x} 196 H${x + 73.4} V262 ${after ? `Q${x + 36.7} 300 ${x} 262` : `H${x}`} Z`} fill={i % 2 ? (after ? B.milk : '#E5E7EB') : after ? B.gold : '#A35B55'} />;
        })}
      </g>
      {after ? (
        [[660, 0], [958, 0]].map(([x]) => (
          <g key={x}>
            <circle cx={x} cy="512" r="32" fill="#4C7A4E" />
            <circle cx={x - 18} cy="532" r="24" fill="#5F9360" />
            <circle cx={x + 18} cy="532" r="24" fill="#3F6A42" />
            <path d={`M${x - 28} 542 H${x + 28} L${x + 20} 590 H${x - 20} Z`} fill={B.milk} />
          </g>
        ))
      ) : null}
    </svg>
  );
};

export const Sign: React.FC<{after: boolean}> = ({after}) =>
  after ? (
    <div style={{...center, gap: 24, width: 640, height: 124, borderRadius: 24, background: B.milk, boxShadow: '0 12px 26px rgba(6,20,35,.3)'}}>
      <Mark h={92} />
      <span style={{fontFamily: CAP, fontSize: 74, color: B.plum, lineHeight: 1}}>Brew &amp; Bean</span>
    </div>
  ) : (
    <div style={{...center, width: 640, height: 124}}>
      <div style={{...center, width: 520, height: 108, background: '#F8FAFC', border: '6px solid #7F1D1D', rotate: '-3deg', fontFamily: LOB, fontSize: 66, color: '#B3261E'}}>Coffee Shop</div>
    </div>
  );

export const Example: React.FC<{dark?: boolean; top?: number}> = ({dark, top = 116}) => (
  <div style={{position: 'absolute', top, left: 72, zIndex: 20, padding: '12px 26px', borderRadius: 99, fontFamily, fontSize: 32, fontWeight: 700, color: dark ? C.ice : C.navy, background: dark ? 'rgba(255,255,255,.16)' : C.grey}}>Illustrative example</div>
);
