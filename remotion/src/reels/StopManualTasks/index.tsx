import type {ReelDef} from '../../kit/ReelFrame';
import {FollowUps, Hook, Queries, Scheduling} from './ScenesA';
import {DataEntry, Emails, Outro, Reporting, Social} from './ScenesB';
import voice from './voice.json';

// One scene per spoken beat in reels/DAY17_STOP_MANUAL_TASKS/job.yaml, in the same order.
export const reel: ReelDef = {
  id: 'StopManualTasks',
  voice,
  scenes: {Hook, Scheduling, FollowUps, Queries, Reporting, DataEntry, Emails, Social, Outro},
};
