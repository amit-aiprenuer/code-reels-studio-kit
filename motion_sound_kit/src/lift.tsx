import React from 'react';
import {AbsoluteFill} from 'remotion';

/** Layout without bottom captions (`captionStyle: 'none'`): scene content grows a little and moves down into the caption area. */
const S = 1.05, DY = 82;
export const Lifted = React.createContext(false);
export const lifted: React.CSSProperties = {transformOrigin: '50% 0', transform: `translateY(${DY}px) scale(${S})`};
/** Undoes the lift: put full-screen backgrounds and flashes in here, or a gap shows at the top. */
export const Full: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={React.useContext(Lifted) ? {transformOrigin: '50% 0', transform: `scale(${1 / S}) translateY(${-DY}px)`} : undefined}>{children}</AbsoluteFill>
);
export const Fill: React.FC<{bg: string}> = ({bg}) => <Full><AbsoluteFill style={{background: bg}} /></Full>;
/** Inside <Full>: where a height of the lifted content ends up on screen (for the fades behind headline and bottom line). */
export const useLiftY = () => { const on = React.useContext(Lifted); return (y: number) => (on ? Math.round(y * S + DY) : y); };
