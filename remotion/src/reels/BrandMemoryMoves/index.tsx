import type {ReelDef} from '../../kit/ReelFrame';
import {Check, Ending, Guide, Identity, Layers, LogoWall, Position, Recall, Reveal, Test, Touch, Twist} from './Scenes';
import voice from './voice.json';

// Same script and voice as BrandMemory (DAY20), rebuilt with the moves in MOTION_PLAYBOOK.md.
export const reel: ReelDef = {
  id: 'BrandMemoryMoves',
  voice,
  progress: false,
  captionsOnHook: true,
  captionStyle: 'none',
  dark: ['Recall', 'Layers', 'Position', 'Ending'],
  scenes: {Test, Recall, Reveal, Check, Layers, Position, LogoWall, Identity, Touch, Guide, Twist, Ending},
};
