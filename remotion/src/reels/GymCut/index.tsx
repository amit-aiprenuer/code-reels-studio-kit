import type {ReelDef} from '../../kit/ReelFrame';
import {After, Before, Colour, Edit, End, Hook, Mix, Mute, Problem, Select, Services, Trust, Twice} from './Scenes';
import voice from './voice.json';

// One scene per spoken beat in reels/DAY30_VIDEO_EDITING_REMOTION/job.yaml, in the same order.
export const reel: ReelDef = {
  id: 'GymCut',
  voice,
  progress: false,
  captionsOnHook: true,
  captionStyle: 'none',
  flow: true,
  dark: ['Hook', 'Twice', 'Problem', 'End'],
  scenes: {Hook, Twice, Problem, Edit, Trust, Services, Select, Colour, Mix, Mute, Before, After, End},
};
