import type {ReelDef} from '../../kit/ReelFrame';
import {Calendar, Collect, Drawers, End, Family, Hook, Hub, Human, Next, Random, Reader, Split, Stairs} from './Scenes';
import voice from './voice.json';

// One scene per spoken beat in reels/DAY28_CONTENT_MARKETING_REMOTION/job.yaml, in the same order.
export const reel: ReelDef = {
  id: 'KitchenGuide',
  voice,
  progress: false,
  captionsOnHook: true,
  captionStyle: 'none',
  flow: true,
  dark: ['Hook', 'Family', 'Random', 'End'],
  scenes: {Hook, Family, Random, Stairs, Split, Human, Drawers, Collect, Calendar, Next, Hub, Reader, End},
};
