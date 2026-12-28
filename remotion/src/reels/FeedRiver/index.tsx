import type {ReelDef} from '../../kit/ReelFrame';
import {Approve, Cycle, End, Fade, Gaps, Grid, Hook, Pillars, Reply, Rhythm, Shapes, Story, Tracks} from './Scenes';
import voice from './voice.json';

// One scene per spoken beat in reels/DAY29_SOCIAL_MEDIA_REMOTION/job.yaml, in the same order.
export const reel: ReelDef = {
  id: 'FeedRiver',
  voice,
  progress: false,
  captionsOnHook: true,
  captionStyle: 'none',
  flow: true,
  dark: ['Hook', 'Gaps', 'Fade', 'End'],
  scenes: {Hook, Gaps, Fade, Tracks, Cycle, Story, Pillars, Shapes, Approve, Reply, Grid, Rhythm, End},
};
