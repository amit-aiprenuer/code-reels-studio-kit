import type {ReelDef} from '../../kit/ReelFrame';
import {Ache, Again, Answers, End, Fights, Hundred, Layers, Leaves, NextStep, Paths, Rewind, Speed, Thumb, Wait} from './Scenes';
import voice from './voice.json';

// One scene per spoken beat in reels/DAY24_WEBSITE_TOOTHACHE_TEST_REMOTION/job.yaml, in the same order.
export const reel: ReelDef = {
  id: 'WebsiteTest',
  voice,
  progress: false,
  captionsOnHook: true,
  captionStyle: 'none',
  dark: ['Ache', 'Wait', 'Hundred', 'Fights', 'Leaves', 'Rewind', 'Again', 'Layers', 'End'],
  scenes: {Ache, Wait, Hundred, Fights, Leaves, Rewind, Speed, Thumb, Answers, NextStep, Again, Layers, Paths, End},
};
