import type {ReelDef} from '../../kit/ReelFrame';
import {AiReply, Average, ByHand, Flow, Hook, Human, Learn, Wall} from './Scenes';
import voice from './voice.json';

// One scene per spoken beat in reels/DAY21_LEAD_REPLY_REMOTION/job.yaml, in the same order.
export const reel: ReelDef = {
  id: 'LeadReply',
  voice,
  progress: false,
  captionsOnHook: true,
  captionStyle: 'none',
  dark: ['AiReply', 'Human'],
  scenes: {Hook, Wall, Average, ByHand, AiReply, Flow, Human, Learn},
};
