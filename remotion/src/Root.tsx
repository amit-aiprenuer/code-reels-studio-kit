import React from 'react';
import {Composition, Folder} from 'remotion';
import {ReelFrame, timeline} from './kit/ReelFrame';
import {LAB, LAB_FRAMES, MotionLab} from './lab/MotionLab';
import {REELS} from './reels';

const size = {width: 1080, height: 1920, fps: 30};

// Props are serialised to JSON, so pass the reel id and look the scenes up here.
const ReelById: React.FC<{id: string}> = ({id}) => <ReelFrame def={REELS.find((r) => r.id === id)!} />;

export const Root: React.FC = () => (
  <>
    {REELS.map((def) => {
      const {total, scenes} = timeline(def);
      return (
        <React.Fragment key={def.id}>
          <Composition id={def.id} component={ReelById} defaultProps={{id: def.id}} durationInFrames={total} {...size} />
          <Folder name={`${def.id}-Scenes`}>
            {scenes.map((s) => (
              <Composition key={s.id} id={`${def.id}-${s.id}`} component={s.Comp} durationInFrames={s.frames} {...size} />
            ))}
          </Folder>
        </React.Fragment>
      );
    })}
    <Composition id="MotionLab" component={MotionLab} durationInFrames={LAB_FRAMES} {...size} />
    <Folder name="MotionLab-Scenes">
      {LAB.map((s) => (
        <Composition key={s.id} id={`Lab-${s.id}`} component={s.Comp} durationInFrames={s.frames} {...size} />
      ))}
    </Folder>
  </>
);
