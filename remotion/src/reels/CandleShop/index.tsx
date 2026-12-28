import type {ReelDef} from '../../kit/ReelFrame';
import {Ask, Choice, End, Hook, Parcels, PathTo, Reads, Receipt, Remake, Roads, Two, Weak, Words} from './Scenes';
import voice from './voice.json';

// One scene per spoken beat in reels/DAY34_ECOMMERCE_REMOTION/job.yaml, in the same order.
export const reel: ReelDef = {
  id: 'CandleShop',
  voice,
  progress: false,
  captionsOnHook: true,
  captionStyle: 'none',
  flow: true,
  dark: ['Hook', 'Two', 'Weak', 'Ask', 'End'],
  scenes: {Hook, Two, Weak, Ask, Roads, PathTo, Reads, Parcels, Words, Receipt, Remake, Choice, End},
};
