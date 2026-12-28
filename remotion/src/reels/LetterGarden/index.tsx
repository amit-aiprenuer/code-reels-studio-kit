import type {ReelDef} from '../../kit/ReelFrame';
import {Blast, Dry, End, Hook, List, Look, Match, Nurture, Pots, Prefs, Remake, Series, Tip} from './Scenes';
import voice from './voice.json';

// One scene per spoken beat in reels/DAY36_EMAIL_REMOTION/job.yaml, in the same order.
export const reel: ReelDef = {
  id: 'LetterGarden',
  voice,
  progress: false,
  captionsOnHook: true,
  captionStyle: 'none',
  flow: true,
  dark: ['Hook', 'Tip', 'Dry', 'Blast', 'End'],
  scenes: {Hook, Tip, Dry, Blast, Nurture, Prefs, List, Pots, Series, Look, Remake, Match, End},
};
