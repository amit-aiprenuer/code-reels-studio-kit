import type {ReelDef} from '../../kit/ReelFrame';
import {EndCard, Flash, Iceberg, Recall, Reveal, SelfCheck} from './Story';
import {Guidelines, LogoDesign, Positioning, ToneAndType, Touchpoints, Twist} from './Services';
import voice from './voice.json';

// One scene per spoken beat in reels/DAY20_BRANDING_MEMORY_TEST_REMOTION/job.yaml, in the same order.
export const reel: ReelDef = {
  id: 'BrandMemory',
  voice,
  progress: false,
  captionsOnHook: true,
  captionStyle: 'none',
  dark: ['Recall', 'Iceberg', 'Positioning', 'EndCard'],
  scenes: {Flash, Recall, Reveal, SelfCheck, Iceberg, Positioning, LogoDesign, ToneAndType, Touchpoints, Guidelines, Twist, EndCard},
};
