import type {ReelDef} from '../../kit/ReelFrame';
import {After, AskAi, Before, Citations, Clash, Discover, End, Evening, Four, Hook, Page, Problems, Profile, Reputation, Route} from './Scenes';
import voice from './voice.json';

// One scene per spoken beat in reels/DAY25_LOCAL_SEO_REMOTION/job.yaml, in the same order.
export const reel: ReelDef = {
  id: 'LocalSeo',
  voice,
  progress: false,
  captionsOnHook: true,
  captionStyle: 'none',
  flow: true,
  dark: ['Hook', 'Evening', 'Problems', 'Clash', 'End'],
  scenes: {Hook, Evening, Problems, Clash, Discover, AskAi, Four, Profile, Page, Citations, Reputation, Before, After, Route, End},
};
