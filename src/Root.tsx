import React from 'react';
import {Composition} from 'remotion';
import {
  REEL01_DURATION_FRAMES,
  Reel01SodaVsWater,
} from './reels/reel01_soda_vs_water';
import {FB_REEL_FPS, FB_REEL_HEIGHT, FB_REEL_WIDTH} from './types/reel';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BioViewReel-01"
        component={Reel01SodaVsWater}
        durationInFrames={REEL01_DURATION_FRAMES}
        fps={FB_REEL_FPS}
        width={FB_REEL_WIDTH}
        height={FB_REEL_HEIGHT}
        defaultProps={{showSafeZone: false}}
      />
      <Composition
        id="BioViewReel-01-SafeZone"
        component={Reel01SodaVsWater}
        durationInFrames={REEL01_DURATION_FRAMES}
        fps={FB_REEL_FPS}
        width={FB_REEL_WIDTH}
        height={FB_REEL_HEIGHT}
        defaultProps={{showSafeZone: true}}
      />
    </>
  );
};
