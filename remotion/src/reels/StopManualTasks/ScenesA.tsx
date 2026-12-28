import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {C, Cursor, Shell, Toast, card, center, fontFamily, lin, pop, tw} from '../../kit/theme';

/** Smooth multi-stop movement, used for cursors. */
export const keys = (f: number, at: number[], v: number[]) =>
  interpolate(f, at, v, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (t) => t * t * (3 - 2 * t)});

export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const tasks: [string, number, number, number][] = [
    ['Appointment scheduling', 70, 850, -5],
    ['Lead follow-ups', 560, 985, 4],
    ['Customer queries', 90, 1110, 3],
    ['Reporting', 640, 1215, -6],
    ['Data entry', 130, 1350, -4],
    ['Email responses', 520, 1430, 5],
    ['Social media planning', 170, 1580, -2],
  ];
  const s = pop(f, 0, 11);
  const line: React.CSSProperties = {position: 'absolute', width: '100%', textAlign: 'center', fontSize: 104, fontWeight: 900, letterSpacing: '-0.04em'};
  return (
    <AbsoluteFill style={{fontFamily, color: C.night, background: `linear-gradient(165deg, ${C.blue}, ${C.cyan})`}}>
      <div style={{...line, top: 160}}>Stop doing these</div>
      <div style={{...line, top: 235, fontSize: 500, lineHeight: 1, scale: String(0.75 + 0.25 * s), rotate: `${(1 - s) * -9}deg`}}>7</div>
      <div style={{...line, top: 690}}>tasks manually</div>
      {tasks.map(([x, left, top, r], i) => {
        const p = pop(f, 2 + i * 3);
        const k = tw(f, 38 + i * 4, 48 + i * 4);
        return (
          <div
            key={x}
            style={{
              position: 'absolute',
              left,
              top,
              rotate: `${r + (1 - p) * r * 6}deg`,
              translate: `0px ${(1 - p) * 900}px`,
              padding: '28px 40px',
              borderRadius: 28,
              background: C.white,
              fontSize: 48,
              fontWeight: 800,
              boxShadow: '0 22px 46px rgba(6,20,35,.24)',
              whiteSpace: 'nowrap',
            }}
          >
            {x}
            <div style={{position: 'absolute', left: 26, top: '50%', height: 9, borderRadius: 9, background: C.red, width: `calc(${k * 100}% - ${k * 52}px)`, rotate: '-1.5deg'}} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const Scheduling: React.FC = () => {
  const f = useCurrentFrame();
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const hrs = ['9', '10', '11', '2', '3'];
  const picks: [number, number, number][] = [[1, 1, 52], [3, 2, 76], [2, 3, 98]];
  const taken = ['0-3', '4-0', '0-0', '4-3'];
  const W = 158;
  const H = 142;
  const X = 124;
  const Y = 196;
  const px = (d: number) => 72 + X + d * W + 104;
  const py = (h: number) => 470 + Y + h * H + 100;
  const at = [28, 50, 60, 74, 84, 96];
  const [a, b, c] = picks;
  const hit = picks.find((q) => f >= q[2] && f < q[2] + 12);
  return (
    <Shell n={1} title={['Appointment', 'scheduling']}>
      <div style={{position: 'absolute', inset: 0, perspective: 1800}}>
        <div style={{...card, position: 'absolute', left: 72, top: 470, width: 936, height: 940, transform: `rotateX(${(1 - tw(f, 4, 34)) * 38}deg)`, transformOrigin: '50% 100%', opacity: tw(f, 4, 16)}}>
          <div style={{position: 'absolute', left: 40, top: 34, fontSize: 50, fontWeight: 900}}>Pick your slot</div>
          <div style={{position: 'absolute', right: 36, top: 32, padding: '12px 28px', borderRadius: 99, background: C.grey, fontSize: 34, fontWeight: 700}}>Booking link</div>
          {days.map((d, i) => (
            <div key={d} style={{position: 'absolute', left: X + i * W, top: 134, width: W - 14, textAlign: 'center', fontSize: 36, fontWeight: 700, color: C.slate}}>{d}</div>
          ))}
          {hrs.map((h, y) => (
            <React.Fragment key={h}>
              <div style={{...center, position: 'absolute', left: 22, width: 94, top: Y + y * H, height: H - 14, fontSize: 34, fontWeight: 700, color: C.slate}}>{h}:00</div>
              {days.map((_, x) => {
                const pick = picks.find((q) => q[0] === x && q[1] === y);
                const was = taken.includes(`${x}-${y}`);
                return (
                  <div key={x} style={{...center, position: 'absolute', left: X + x * W, top: Y + y * H, width: W - 14, height: H - 14, borderRadius: 24, background: was ? C.grey : C.ice, border: `2px solid ${C.grey}`, color: C.slate, fontSize: 32, fontWeight: 700}}>
                    {was ? 'Taken' : null}
                    {pick ? <div style={{...center, position: 'absolute', inset: -4, borderRadius: 26, background: C.blue, color: C.night, fontSize: 34, fontWeight: 800, scale: String(pop(f, pick[2], 10))}}>Booked</div> : null}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
      <Cursor
        x={keys(f, at, [980, px(a[0]), px(a[0]), px(b[0]), px(b[0]), px(c[0])])}
        y={keys(f, at, [1500, py(a[1]), py(a[1]), py(b[1]), py(b[1]), py(c[1])])}
        press={hit ? lin(f, hit[2] - 1, hit[2] + 12) : 0}
      />
      <Toast p={pop(f, 110)} top={1370}>No back and forth</Toast>
    </Shell>
  );
};

export const FollowUps: React.FC = () => {
  const f = useCurrentFrame();
  const path = 'M 540 40 C 1000 130, 1000 320, 540 370 S 80 600, 540 690 S 960 860, 540 960';
  const go = lin(f, 16, 98);
  const msgs: [string, string, number, number, number][] = [
    ['Day 1', 'Thanks for your enquiry', 72, 500, 24],
    ['Day 3', 'Here is a quick example', 330, 780, 50],
    ['Day 7', 'Shall we book a call?', 72, 1060, 76],
  ];
  return (
    <Shell n={2} title={['Lead', 'follow-ups']}>
      <svg style={{position: 'absolute', left: 0, top: 450}} width="1080" height="1000" viewBox="0 0 1080 1000" fill="none">
        <path d={path} stroke={C.grey} strokeWidth="14" strokeLinecap="round" />
        <path d={path} stroke={C.blue} strokeWidth="14" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - go} />
      </svg>
      {msgs.map(([d, m, left, top, at]) => {
        const p = pop(f, at);
        return (
          <div key={d} style={{...card, position: 'absolute', left, top, width: 678, padding: '34px 40px', scale: String(0.6 + 0.4 * p), opacity: Math.min(1, p * 1.4), rotate: `${(1 - p) * (left > 100 ? 10 : -10)}deg`}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 34, fontWeight: 800}}>
              <span style={{padding: '8px 24px', borderRadius: 99, background: C.blue, color: C.night}}>{d}</span>
              <span style={{color: C.slate, opacity: tw(f, at + 8, at + 16)}}>Sent automatically</span>
            </div>
            <div style={{fontSize: 50, fontWeight: 800, marginTop: 22, letterSpacing: '-0.02em'}}>{m}</div>
          </div>
        );
      })}
      <Toast p={pop(f, 100)} top={1355}>Lead replied</Toast>
    </Shell>
  );
};

export const Queries: React.FC = () => {
  const f = useCurrentFrame();
  const msg = (at: number, me: boolean, txt: string) =>
    f < at ? null : (
      <div style={{alignSelf: me ? 'flex-end' : 'flex-start', maxWidth: 590, padding: '30px 38px', borderRadius: 38, borderBottomRightRadius: me ? 10 : 38, borderBottomLeftRadius: me ? 38 : 10, background: me ? C.blue : C.grey, color: C.night, fontSize: 46, lineHeight: 1.2, fontWeight: 700, scale: String(pop(f, at, 14)), transformOrigin: me ? '100% 100%' : '0 100%'}}>{txt}</div>
    );
  const typing = f >= 30 && f < 48;
  const h = pop(f, 104, 12);
  return (
    <Shell n={3} title={['Customer', 'queries']}>
      <div style={{position: 'absolute', left: 130, top: 460, width: 820, height: 1060, borderRadius: 76, background: C.night, padding: 22, translate: `0px ${(1 - tw(f, 2, 26)) * 500}px`, boxShadow: '0 50px 100px rgba(6,20,35,.3)'}}>
        <div style={{height: '100%', borderRadius: 56, background: C.white, overflow: 'hidden'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '30px 36px', borderBottom: `3px solid ${C.grey}`}}>
            <div style={{...center, width: 76, height: 76, borderRadius: 76, background: `linear-gradient(140deg,${C.blue},${C.cyan})`, fontSize: 34, fontWeight: 900}}>AI</div>
            <div style={{fontSize: 42, fontWeight: 800}}>Your assistant</div>
          </div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 26, padding: 34}}>
            {msg(14, false, 'Are you open on Saturday?')}
            {typing ? (
              <div style={{display: 'flex', gap: 14, padding: '34px 38px', borderRadius: 36, background: C.blue, alignSelf: 'flex-end'}}>
                {[0, 1, 2].map((i) => <div key={i} style={{width: 20, height: 20, borderRadius: 20, background: C.night, translate: `0px ${-10 * Math.max(0, Math.sin(f / 2.6 - i))}px`}} />)}
              </div>
            ) : null}
            {msg(48, true, 'Yes, we are! Want to book a visit?')}
            {msg(74, false, 'I need a custom package')}
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 90, top: 1250, width: 900, padding: '38px 44px', borderRadius: 40, background: C.night, color: C.ice, border: `5px solid ${C.cyan}`, display: 'flex', alignItems: 'center', gap: 30, translate: `${(1 - h) * 1100}px 0px`, rotate: `${-2 + (1 - h) * 12}deg`}}>
        <div style={{...center, width: 104, height: 104, borderRadius: 104, background: C.cyan, color: C.night, fontSize: 40, fontWeight: 900}}>You</div>
        <div>
          <div style={{fontSize: 50, fontWeight: 900}}>Tricky one, over to you</div>
          <div style={{fontSize: 36, fontWeight: 500, marginTop: 4}}>Full chat attached</div>
        </div>
      </div>
    </Shell>
  );
};
