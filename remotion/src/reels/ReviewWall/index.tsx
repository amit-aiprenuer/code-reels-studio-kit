import type {ReelDef} from '../../kit/ReelFrame';
import {After, Approve, Before, Board, Drain, Driver, End, Four, Hook, Inbox, Means, Paste, Path, Stays} from './Scenes';
import voice from './voice.json';

// One scene per spoken beat in reels/DAY27_REPUTATION_REMOTION/job.yaml, in the same order.
export const reel: ReelDef = {
  id: 'ReviewWall',
  voice,
  progress: false,
  captionsOnHook: true,
  captionStyle: 'none',
  flow: true,
  dark: ['Hook', 'Driver', 'Drain', 'Paste', 'End'],
  scenes: {Hook, Driver, Drain, Paste, Means, Path, Four, Inbox, Approve, Board, Before, After, Stays, End},
};
