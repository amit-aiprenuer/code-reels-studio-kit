import type {ReelDef} from '../../kit/ReelFrame';
import {Badges, Board, Connect, End, Fit, Hook, Label, Real, Rights, Shelf, Steps5, Use, Wrong} from './Scenes';
import voice from './voice.json';

// One scene per spoken beat in reels/DAY31_INFLUENCER_REMOTION/job.yaml, in the same order.
export const reel: ReelDef = {
  id: 'TrailCreators',
  voice,
  progress: false,
  captionsOnHook: true,
  captionStyle: 'none',
  flow: true,
  dark: ['Hook', 'Shelf', 'Wrong', 'End'],
  scenes: {Hook, Shelf, Wrong, Connect, Steps5, Real, Badges, Fit, Rights, Label, Board, Use, End},
};
