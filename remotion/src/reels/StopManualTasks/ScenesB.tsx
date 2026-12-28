import React from 'react';
import {AbsoluteFill, CanvasImage, staticFile, useCurrentFrame} from 'remotion';
import {keys} from './ScenesA';
import {Backdrop, C, Cursor, Shell, Toast, card, center, fontFamily, lin, pop, tw} from '../../kit/theme';

export const Reporting: React.FC = () => {
  const f = useCurrentFrame();
  const src = ['Ads', 'Email', 'Website'];
  const bars = [38, 52, 46, 68, 62, 92];
  const pts = [150, 128, 138, 84, 72, 18];
  const g = tw(f, 40, 84);
  return (
    <Shell n={4} title={['Weekly', 'reporting']}>
      {src.map((s, i) => (
        <div key={s} style={{...center, position: 'absolute', left: 72 + i * 318, top: 462, width: 300, height: 116, borderRadius: 32, background: C.night, color: C.ice, fontSize: 46, fontWeight: 800, scale: String(pop(f, 6 + i * 4))}}>{s}</div>
      ))}
      <svg style={{position: 'absolute', left: 0, top: 578}} width="1080" height="130" fill="none">
        {src.map((s, i) => {
          const d = `M ${222 + i * 318} 0 C ${222 + i * 318} 70, 540 50, 540 130`;
          const go = (lin(f, 18, 90) * 3 + i * 0.3) % 1;
          return (
            <g key={s} opacity={tw(f, 14, 22)}>
              <path d={d} stroke={C.grey} strokeWidth="8" />
              <path d={d} stroke={C.blue} strokeWidth="12" strokeLinecap="round" pathLength={1} strokeDasharray="0.16 2" strokeDashoffset={0.16 - 1.16 * go} />
            </g>
          );
        })}
      </svg>
      <div style={{...card, position: 'absolute', left: 72, top: 700, width: 936, height: 710, padding: 46, scale: String(0.88 + 0.12 * pop(f, 20)), opacity: tw(f, 16, 26)}}>
        <div style={{fontSize: 48, fontWeight: 900}}>This week</div>
        <div style={{position: 'absolute', left: 46, right: 46, bottom: 70, height: 500, display: 'flex', alignItems: 'flex-end', gap: 26, borderBottom: `5px solid ${C.grey}`}}>
          {bars.map((b, i) => (
            <div key={i} style={{flex: 1, borderRadius: '20px 20px 0 0', background: i === 5 ? `linear-gradient(${C.cyan},${C.blue})` : C.grey, height: `${b * pop(f, 30 + i * 4, 15) * 0.8}%`}} />
          ))}
        </div>
        <svg style={{position: 'absolute', left: 46, top: 120}} width="844" height="200" fill="none">
          <polyline points={pts.map((y, i) => `${60 + i * 145},${y + 20}`).join(' ')} stroke={C.night} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - g} />
          <circle cx={785} cy={38} r={19 * pop(f, 66)} fill={C.night} stroke={C.white} strokeWidth="7" />
        </svg>
      </div>
      <Toast p={pop(f, 78)} top={1370}>Ready every Monday</Toast>
    </Shell>
  );
};

export const DataEntry: React.FC = () => {
  const f = useCurrentFrame();
  const q = tw(f, 0, 30);
  const rows = ['Name', 'Email', 'Phone'];
  return (
    <Shell n={5} title={['Data', 'entry']}>
      <div style={{position: 'absolute', inset: 0, perspective: 1700}}>
        <div style={{...card, position: 'absolute', left: 72, top: 450, width: 936, height: 640, overflow: 'hidden', transform: `rotateY(${(1 - q) * -48 + 2 * Math.sin(f / 40)}deg) translateX(${(1 - q) * 500}px)`}}>
          <CanvasImage src={staticFile('StopManualTasks/zapier_crop.jpg')} width={936} height={863} style={{position: 'absolute', left: 0, top: -14, width: 936, height: 863}} />
          <div style={{position: 'absolute', left: 146, top: 132, height: 74, width: 640 * tw(f, 66, 88), background: C.cyan, mixBlendMode: 'multiply', borderRadius: 10}} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '22px 36px', background: C.night, color: C.ice, fontSize: 38, fontWeight: 700}}>Zapier survey, 2021</div>
        </div>
      </div>
      {['Form', 'Sheet'].map((h, s) => (
        <div key={h} style={{...card, position: 'absolute', left: s ? 618 : 72, top: 1130, width: 390, height: 356, padding: '24px 32px', translate: `0px ${(1 - pop(f, 18 + s * 5)) * 700}px`}}>
          <div style={{fontSize: 40, fontWeight: 900}}>{h}</div>
          {rows.map((r, i) => (
            <div key={r} style={{height: 68, marginTop: 14, borderRadius: 16, background: C.ice, border: `2px solid ${C.grey}`, padding: '0 20px', display: 'flex', alignItems: 'center', fontSize: 34, fontWeight: 700}}>
              <span style={{opacity: s ? tw(f, 58 + i * 14, 64 + i * 14) : 1}}>{r}</span>
            </div>
          ))}
        </div>
      ))}
      {rows.map((r, i) => {
        const p = lin(f, 42 + i * 14, 60 + i * 14);
        return <div key={r} style={{position: 'absolute', left: 440 + p * 140, top: 1234 + i * 82, width: 66, height: 40, borderRadius: 20, background: C.blue, opacity: p > 0 && p < 1 ? 1 : 0}} />;
      })}
    </Shell>
  );
};

export const Emails: React.FC = () => {
  const f = useCurrentFrame();
  const items: [string, string][] = [
    ['Quote request', 'Thanks for reaching out. Here is how our pricing works.'],
    ['Change my booking', 'No problem at all. Here are three other times.'],
    ['Invoice question', 'Your invoice is attached. Shout if anything looks off.'],
  ];
  const press = [36, 58, 80];
  const hit = press.find((x) => f >= x - 1 && f < x + 11);
  return (
    <Shell n={6} title={['Email', 'responses']}>
      {[2, 1, 0].map((i) => {
        const [title, reply] = items[i];
        const last = i === 2;
        const out = last ? 0 : tw(f, press[i] + 6, press[i] + 24);
        const depth = i - press.slice(0, i).reduce((s, x) => s + tw(f, x + 6, x + 18), 0);
        const from = i ? press[i - 1] + 4 : 6;
        const txt = reply.slice(0, Math.round(reply.length * lin(f, from, press[i] - 6)));
        const sent = f >= press[i];
        return (
          <div key={title} style={{...card, position: 'absolute', left: 72, top: 510, width: 936, height: 800, padding: 54, translate: `${out * 1200}px ${(1 - pop(f, 2 + i * 3)) * 900 + depth * 62 - out * 160}px`, rotate: `${out * 16}deg`, scale: String(1 - depth * 0.05)}}>
            <div style={{fontSize: 38, fontWeight: 700, color: C.slate}}>New email</div>
            <div style={{fontSize: 68, fontWeight: 900, letterSpacing: '-0.03em', marginTop: 4}}>{title}</div>
            <div style={{marginTop: 32, height: 340, padding: '34px 38px', borderRadius: 32, background: C.ice, border: `2px solid ${C.grey}`}}>
              <div style={{display: 'inline-block', padding: '8px 24px', borderRadius: 99, background: C.cyan, fontSize: 34, fontWeight: 800}}>AI draft</div>
              <div style={{fontSize: 48, lineHeight: 1.3, fontWeight: 500, marginTop: 20}}>{txt}<span style={{opacity: sent ? 0 : 1, color: C.blue}}>|</span></div>
            </div>
            <div style={{...center, position: 'absolute', left: 54, right: 54, bottom: 48, height: 124, borderRadius: 34, background: sent ? C.night : C.blue, color: sent ? C.ice : C.night, fontSize: 52, fontWeight: 900}}>{sent ? 'Sent' : 'Approve'}</div>
          </div>
        );
      })}
      <Cursor x={keys(f, [10, 32], [960, 680])} y={keys(f, [10, 32], [1500, 1205])} press={hit === undefined ? 0 : lin(f, hit - 1, hit + 11)} />
    </Shell>
  );
};

export const Social: React.FC = () => {
  const f = useCurrentFrame();
  const kinds: [string, string, string][] = [['Reel', C.blue, C.night], ['Post', C.night, C.ice], ['Story', C.cyan, C.night]];
  return (
    <Shell n={7} title={['Social media', 'planning']}>
      <div style={{...card, position: 'absolute', left: 60, top: 470, width: 960, height: 950, padding: '36px 36px', scale: String(0.9 + 0.1 * pop(f, 2)), opacity: tw(f, 0, 12)}}>
        <div style={{fontSize: 48, fontWeight: 900}}>This month</div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 16, marginTop: 24}}>
          {Array.from({length: 20}, (_, i) => {
            const x = i % 5;
            const y = Math.floor(i / 5);
            const p = tw(f, 26 + (x + y) * 6, 48 + (x + y) * 6);
            const [label, bg, fg] = kinds[(x + y * 2) % 3];
            const back = p > 0.5;
            return (
              <div key={i} style={{...center, height: 180, borderRadius: 26, transform: `perspective(900px) rotateY(${p * 180}deg)`, background: back ? bg : C.ice, border: `2px solid ${back ? bg : C.grey}`}}>
                <div style={{transform: back ? 'rotateY(180deg)' : undefined, fontSize: 44, fontWeight: 800, color: back ? fg : C.slate}}>{back ? label : i + 1}</div>
              </div>
            );
          })}
        </div>
      </div>
      <Toast p={pop(f, 94)} top={1375}>Month scheduled</Toast>
    </Shell>
  );
};

export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const names = ['Scheduling', 'Follow-ups', 'Queries', 'Reporting', 'Data entry', 'Email', 'Social media'];
  const typed = 'LEARN'.slice(0, Math.floor(lin(f, 84, 104) * 5));
  return (
    <AbsoluteFill style={{fontFamily, color: C.navy}}>
      <Backdrop />
      <div style={{position: 'absolute', top: 170, left: 72, right: 72, fontSize: 104, lineHeight: 1.02, fontWeight: 900, letterSpacing: '-0.04em'}}>Which one eats most of your time?</div>
      <div style={{position: 'absolute', top: 460, left: 72, right: 72, display: 'flex', flexWrap: 'wrap', gap: 20}}>
        {names.map((n, i) => {
          const win = i === 1 && f >= 50;
          const on = win || (f < 50 && Math.floor(f / 7) % 7 === i);
          return <div key={n} style={{padding: '24px 38px', borderRadius: 99, fontSize: 46, fontWeight: 800, scale: String(pop(f, 4 + i * 3) * (win ? 1.06 : 1)), background: on ? C.blue : C.white, color: C.night, border: `3px solid ${on ? C.blue : C.grey}`}}>{n}</div>;
        })}
      </div>
      <div style={{position: 'absolute', left: 72, right: 72, top: 872, padding: '46px 48px 52px', borderRadius: 48, background: C.night, color: C.ice, translate: `0px ${(1 - pop(f, 56, 15)) * 1000}px`}}>
        <div style={{fontSize: 50, fontWeight: 700}}>Automate that first. Comment</div>
        <div style={{fontSize: 196, lineHeight: 1.05, fontWeight: 900, letterSpacing: '-0.04em', color: C.cyan}}>LEARN</div>
        <div style={{marginTop: 26, height: 116, borderRadius: 99, background: C.ice, color: C.night, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 14px 0 44px', fontSize: 48, fontWeight: 800}}>
          <span>{typed || <span style={{color: C.slate, fontWeight: 500}}>Add a comment</span>}</span>
          <div style={{...center, width: 200, height: 88, borderRadius: 99, background: C.blue, fontSize: 42, fontWeight: 900, scale: String(1 + 0.14 * Math.sin(Math.PI * lin(f, 108, 120)))}}>Post</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
