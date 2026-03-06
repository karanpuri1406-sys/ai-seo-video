import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { AISEOVideo, SCENE_DURATIONS } from './AISEOVideo';

// Total frames:
// Scene durations sum: 200+230+230+230+230+130 = 1250
// 5 transitions × 10 frames each = −50
// Total = 1200 frames @ 30fps = exactly 40 seconds

const TRANSITION_OVERHEAD = 5 * 10; // 5 transitions × 10 frames
const TOTAL_FRAMES =
  Object.values(SCENE_DURATIONS).reduce((a, b) => a + b, 0) - TRANSITION_OVERHEAD;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="AISEOVideo"
      component={AISEOVideo}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1080}
      height={1080}
    />
  );
};

registerRoot(RemotionRoot);
