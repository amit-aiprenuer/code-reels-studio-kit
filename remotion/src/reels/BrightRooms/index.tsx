import type {ReelDef} from '../../kit/ReelFrame';
import {Channels, End, Gallery, Hook, Ideas, Join, Kinds, Leak, Mismatch, Path, Plan, Two, Windows} from './Scenes';
import voice from './voice.json';

// One scene per spoken beat in reels/DAY32_SOCIAL_ADS_REMOTION/job.yaml, in the same order.
export const reel: ReelDef = {
  id: 'BrightRooms',
  voice,
  progress: false,
  captionsOnHook: true,
  captionStyle: 'none',
  flow: true,
  dark: ['Hook', 'Two', 'Leak', 'Mismatch', 'End'],
  scenes: {Hook, Two, Leak, Mismatch, Join, Kinds, Windows, Gallery, Channels, Ideas, Plan, Path, End},
};
