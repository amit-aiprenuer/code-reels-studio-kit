import type {ReelDef} from '../../kit/ReelFrame';
import {End, Gaps, Groups, Handoff, Hook, Remake, Rule, Services, Silence, Triple, Useful, Visit, Yes} from './Scenes';
import voice from './voice.json';

// One scene per spoken beat in reels/DAY35_WHATSAPP_REMOTION/job.yaml, in the same order.
export const reel: ReelDef = {
  id: 'ChatStreet',
  voice,
  progress: false,
  captionsOnHook: true,
  captionStyle: 'none',
  flow: true,
  dark: ['Hook', 'Silence', 'Gaps', 'Triple', 'End'],
  scenes: {Hook, Silence, Gaps, Triple, Useful, Yes, Rule, Services, Groups, Handoff, Remake, Visit, End},
};
