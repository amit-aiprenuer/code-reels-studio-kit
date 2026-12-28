import type {ReelDef} from '../../kit/ReelFrame';
import {Alike, Board, Crowd, End, Five, Hook, Makeover, Memory, Mismatch, More, Pieces, Rules, Who} from './Scenes';
import voice from './voice.json';

// One scene per spoken beat in reels/DAY38_BRANDING_REMOTION/job.yaml, in the same order.
export const reel: ReelDef = {
  id: 'BrewIdentity',
  voice,
  progress: false,
  captionsOnHook: true,
  captionStyle: 'none',
  flow: true,
  dark: ['Hook', 'Memory', 'Crowd', 'Mismatch', 'End'],
  scenes: {Hook, Memory, Crowd, Mismatch, More, Pieces, Alike, Five, Who, Rules, Makeover, Board, End},
};
