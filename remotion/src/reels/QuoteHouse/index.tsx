import type {ReelDef} from '../../kit/ReelFrame';
import {Board, Card, End, Flow, Form, Hook, Leaks, Lost, Mess, One, Parts, Text} from './Scenes';
import voice from './voice.json';

// One scene per spoken beat in reels/DAY33_LEAD_GENERATION_REMOTION/job.yaml, in the same order.
export const reel: ReelDef = {
  id: 'QuoteHouse',
  voice,
  progress: false,
  captionsOnHook: true,
  captionStyle: 'none',
  flow: true,
  dark: ['Hook', 'One', 'Leaks', 'Mess', 'End'],
  scenes: {Hook, One, Leaks, Mess, Flow, Form, Text, Parts, Card, Lost, Board, End},
};
