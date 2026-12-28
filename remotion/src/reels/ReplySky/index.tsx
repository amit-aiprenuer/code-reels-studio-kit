import type {ReelDef} from '../../kit/ReelFrame';
import {Average, ByHand, End, Endings, First, Good, Hook, Jobs, Late, Limits, Nora, Talk, Wall} from './Scenes';
import voice from './voice.json';

// One scene per spoken beat in reels/DAY39_LEAD_REPLY_REMOTION/job.yaml, in the same order.
export const reel: ReelDef = {
  id: 'ReplySky',
  voice,
  progress: false,
  captionsOnHook: true,
  captionStyle: 'none',
  flow: true,
  dark: ['Hook', 'Nora', 'Wall', 'Average', 'Late', 'ByHand', 'End'],
  scenes: {Hook, Nora, Wall, Average, Late, ByHand, First, Good, Jobs, Limits, Talk, Endings, End},
};
