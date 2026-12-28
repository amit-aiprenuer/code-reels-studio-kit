import type {ReelDef} from '../../kit/ReelFrame';
import {Again, Campaign, End, Faults, FixContrast, FixFonts, FixMessage, FixSpace, Formats, Guess, Lands, Look, Passed, Study} from './Scenes';
import voice from './voice.json';

// One scene per spoken beat in reels/DAY23_GRAPHIC_DESIGN_ONE_SECOND_TEST_REMOTION/job.yaml, in the same order.
export const reel: ReelDef = {
  id: 'GraphicDesign',
  voice,
  progress: false,
  captionsOnHook: true,
  captionStyle: 'none',
  dark: ['Guess', 'Study', 'Formats', 'End'],
  scenes: {Look, Guess, Faults, Study, Lands, FixMessage, FixContrast, FixFonts, FixSpace, Again, Passed, Formats, Campaign, End},
};
