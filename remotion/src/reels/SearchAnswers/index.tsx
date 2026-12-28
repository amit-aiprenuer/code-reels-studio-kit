import type {ReelDef} from '../../kit/ReelFrame';
import {After, Audit, Before, Broken, Clearer, Combine, End, Entity, Found, Hook, Label, Letters, Morning, OneGoal, Read, Trend, Vague} from './Scenes';
import voice from './voice.json';

// One scene per spoken beat in reels/DAY26_SEO_GEO_AEO_REMOTION/job.yaml, in the same order.
export const reel: ReelDef = {
  id: 'SearchAnswers',
  voice,
  progress: false,
  captionsOnHook: true,
  captionStyle: 'none',
  flow: true,
  dark: ['Hook', 'Morning', 'Trend', 'Broken', 'Vague', 'End'],
  scenes: {Hook, Morning, Trend, Broken, Vague, Letters, Found, Read, OneGoal, Combine, Audit, Label, Entity, Before, After, Clearer, End},
};
