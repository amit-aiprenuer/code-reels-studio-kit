import type {ReelDef} from '../../kit/ReelFrame';
import {Education, EndCard, Example5, Hook, Problem, Solution} from './Scenes';
import voice from './voice.json';

// One scene per spoken beat in reels/DAY19_BRANDING_REMOTION/job.yaml, in the same order.
export const reel: ReelDef = {
  id: 'Branding',
  voice,
  progress: false,
  captionsOnHook: true,
  dark: ['Hook', 'Solution', 'EndCard'],
  scenes: {Hook, Problem, Education, Solution, BeforeAfter: Example5, EndCard},
};
