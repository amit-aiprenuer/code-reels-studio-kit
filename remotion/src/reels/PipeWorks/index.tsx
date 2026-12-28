import type {ReelDef} from '../../kit/ReelFrame';
import {Alert, Copy, End, Hook, Human, Join, Leaks, Loop, Missed, Remake, Reply, Steps, Valves} from './Scenes';
import voice from './voice.json';

// One scene per spoken beat in reels/DAY37_AI_AUTOMATION_REMOTION/job.yaml, in the same order.
export const reel: ReelDef = {
  id: 'PipeWorks',
  voice,
  progress: false,
  captionsOnHook: true,
  captionStyle: 'none',
  flow: true,
  dark: ['Hook', 'Missed', 'Leaks', 'Copy', 'End'],
  scenes: {Hook, Missed, Leaks, Copy, Join, Steps, Loop, Valves, Reply, Alert, Remake, Human, End},
};
