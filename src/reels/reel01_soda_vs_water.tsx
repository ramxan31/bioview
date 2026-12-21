import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {SplitComparisonBg} from '../components/backgrounds/SplitComparisonBg';
import {XRayHuman2D} from '../components/characters/XRayHuman2D';
import {BioViewWatermark} from '../components/engine/BioViewWatermark';
import {SafeZoneOverlay} from '../components/engine/SafeZoneOverlay';
import {TopBanner} from '../components/engine/TopBanner';
import {MeterBar, StatusPill} from '../components/props/HealthProps';
import {BIOVIEW_THEME, FB_REEL_FPS} from '../types/reel';

export const REEL01_DURATION_SEC = 20;
export const REEL01_DURATION_FRAMES = REEL01_DURATION_SEC * FB_REEL_FPS;

export interface Reel01Props {
  showSafeZone?: boolean;
}

/** Smooth arm lift envelope synced to the 3 real gulp/swallow audio cues */
const getDrinkLift = (t: number): number => {
  const sip1 = interpolate(t, [1.3, 1.95, 2.55, 3.0], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const sip2 = interpolate(t, [3.15, 3.75, 4.35, 4.85], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const sip3 = interpolate(t, [4.95, 5.55, 6.2, 6.9], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  return Math.max(sip1, sip2, sip3);
};

/**
 * BioView Reel #01 (Pure 2D Vector Animation, ZERO AI images, 1080x1920 @ 30fps, 20s)
 * Side-by-side X-Ray Human Comparison: SODA vs WATER
 *
 * Beat sheet (20s):
 * - 0.0–2.0s:   Hook — "SODA vs WATER" banner slams in, soda can opens
 * - 2.0–6.5s:   Active drinking — articulated arm lifts 3× in exact sync with real gulps
 * - 6.0–12.4s:  Transformation — Soda kidneys inflame + germs / Water kidneys glow cyan
 * - 12.4–17.5s: Payoff — subtle push-in zoom toward kidneys, INFECTED! vs CLEAN ✓ stamps
 * - 17.5–20.0s: Smooth breathing loop tail
 */
export const Reel01SodaVsWater: React.FC<Reel01Props> = ({
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // Articulated arm drinking motion synced to real gulp SFX (2.0s, 3.8s, 5.6s)
  const drinkLift = getDrinkLift(t);

  // Stomach liquid rises progressively across the 3 gulps
  const stomachFill = interpolate(
    t,
    [1.8, 3.2, 4.9, 7.2],
    [0.06, 0.38, 0.72, 0.96],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    },
  );

  // Organ reaction + facial expression transition (6.0s -> 12.0s)
  const reactionLevel = interpolate(t, [6.0, 12.0], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // Subtle push-in zoom toward kidneys during payoff reveal
  const zoom = interpolate(t, [6.8, 13.5, 18.0, 20.0], [1, 1.07, 1.07, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });

  // Micro-shake on Soda character during heavy infection buildup
  const sodaShake =
    t >= 9.0 && t <= 13.8
      ? Math.sin(frame * 1.9) * interpolate(t, [9.0, 11.4, 13.8], [0, 5.5, 0])
      : 0;

  // Filter health meters (2.4s -> 12.4s)
  const sodaFilter = interpolate(t, [2.4, 12.4], [96, 22], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
  const waterFilter = interpolate(t, [2.4, 12.4], [82, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  // Payoff stamps slam in at 12.4s
  const showStamps = t >= 12.4;
  const stampFrame = Math.max(0, frame - Math.round(12.4 * fps));
  const stampScale = interpolate(
    spring({
      frame: stampFrame,
      fps,
      config: {damping: 10, stiffness: 210, mass: 0.75},
    }),
    [0, 1],
    [0.2, 1],
  );

  return (
    <AbsoluteFill style={{backgroundColor: BIOVIEW_THEME.bgDark}}>
      {/* Pure 2D Vector Medical Split Background */}
      <SplitComparisonBg />

      {/* LEFT HALF: SODA (Pure 2D Vector X-Ray Human) */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: 540,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 300,
            width: 500,
            height: 880,
            transform: `scale(${zoom})`,
            transformOrigin: '50% 72%',
          }}
        >
          <XRayHuman2D
            variant="soda"
            reactionLevel={reactionLevel}
            drinkLift={drinkLift}
            stomachFill={stomachFill}
            time={t}
            shake={sodaShake}
            idPrefix="soda2d"
          />
        </div>

        {/* Status Pill */}
        <div
          style={{
            position: 'absolute',
            top: 1205,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 35,
          }}
        >
          {showStamps && (
            <StatusPill
              text="INFECTED!"
              bg={BIOVIEW_THEME.badAccent}
              scale={stampScale}
            />
          )}
        </div>

        {/* Filter Meter */}
        <div
          style={{
            position: 'absolute',
            top: 1306,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 35,
          }}
        >
          <MeterBar
            label="FILTER"
            value={sodaFilter}
            color={
              sodaFilter < 50 ? BIOVIEW_THEME.badAccent : BIOVIEW_THEME.gold
            }
          />
        </div>
      </div>

      {/* RIGHT HALF: WATER (Pure 2D Vector X-Ray Human) */}
      <div
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          bottom: 0,
          width: 540,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 300,
            width: 500,
            height: 880,
            transform: `scale(${zoom})`,
            transformOrigin: '50% 72%',
          }}
        >
          <XRayHuman2D
            variant="water"
            reactionLevel={reactionLevel}
            drinkLift={drinkLift}
            stomachFill={stomachFill}
            time={t}
            idPrefix="water2d"
          />
        </div>

        {/* Status Pill */}
        <div
          style={{
            position: 'absolute',
            top: 1205,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 35,
          }}
        >
          {showStamps && (
            <StatusPill
              text="CLEAN ✓"
              bg={BIOVIEW_THEME.goodAccent}
              color="#062018"
              scale={stampScale}
            />
          )}
        </div>

        {/* Filter Meter */}
        <div
          style={{
            position: 'absolute',
            top: 1306,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 35,
          }}
        >
          <MeterBar
            label="FILTER"
            value={waterFilter}
            color={BIOVIEW_THEME.goodBright}
          />
        </div>
      </div>

      {/* Top Headline Banner */}
      <TopBanner leftWord="SODA" rightWord="WATER" middleWord="VS" />

      {/* Subtle Brand Watermark (above bottom unsafe zone) */}
      <BioViewWatermark />

      {/* Dev-only Safe Zone Overlay */}
      <SafeZoneOverlay visible={showSafeZone} />

      {/* 20s Real Recorded Foley & Human Reactions Timeline (CC0 Freesound) */}
      {/* Subtle real human heartbeat bed (builds during kidney inflammation, fades for loop) */}
      <Sequence>
        <Audio
          src={staticFile('sfx/reel01_real/heartbeat_60bpm.mp3')}
          volume={(f) =>
            interpolate(
              f / fps,
              [0, 1.4, 6.2, 12.0, 15.2, 18.2, 20.0],
              [0, 0.14, 0.18, 0.34, 0.22, 0.12, 0],
              {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
            )
          }
        />
      </Sequence>
      {/* 0.2s: Real soda can opening pop + hiss */}
      <Sequence
        from={Math.round(0.2 * fps)}
        durationInFrames={Math.round(3.6 * fps)}
      >
        <Audio
          src={staticFile('sfx/reel01_real/soda_can_open.mp3')}
          volume={(f) =>
            interpolate(
              f / fps,
              [0, 0.15, 2.7, 3.6],
              [0, 0.55, 0.42, 0],
              {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
            )
          }
        />
      </Sequence>
      {/* 2.0s: Real human swallow/inhale-gulp as drinking begins */}
      <Sequence from={Math.round(2.0 * fps)}>
        <Audio
          src={staticFile('sfx/reel01_real/heavy_swallow.mp3')}
          volume={0.75}
        />
      </Sequence>
      {/* 2.1s: Real carbonated soda fizzing down the left side */}
      <Sequence
        from={Math.round(2.1 * fps)}
        durationInFrames={Math.round(5.6 * fps)}
      >
        <Audio
          src={staticFile('sfx/reel01_real/soda_pour_fizz.mp3')}
          volume={(f) =>
            interpolate(
              f / fps,
              [0, 0.4, 4.3, 5.6],
              [0, 0.36, 0.28, 0],
              {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
            )
          }
        />
      </Sequence>
      {/* 2.3s: Real pure water flowing down the right side */}
      <Sequence
        from={Math.round(2.3 * fps)}
        durationInFrames={Math.round(5.4 * fps)}
      >
        <Audio
          src={staticFile('sfx/reel01_real/water_pour.mp3')}
          volume={(f) =>
            interpolate(
              f / fps,
              [0, 0.4, 4.2, 5.4],
              [0, 0.38, 0.3, 0],
              {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
            )
          }
        />
      </Sequence>
      {/* 3.8s: Real second gulp synced with arm lift #2 */}
      <Sequence from={Math.round(3.8 * fps)}>
        <Audio src={staticFile('sfx/reel01_real/gulp.mp3')} volume={0.68} />
      </Sequence>
      {/* 5.6s: Real third swallow synced with arm lift #3 */}
      <Sequence from={Math.round(5.6 * fps)}>
        <Audio
          src={staticFile('sfx/reel01_real/heavy_swallow.mp3')}
          volume={0.65}
        />
      </Sequence>
      {/* 6.6s: Real stomach gurgle as Soda turns toxic inside */}
      <Sequence
        from={Math.round(6.6 * fps)}
        durationInFrames={Math.round(5.4 * fps)}
      >
        <Audio
          src={staticFile('sfx/reel01_real/stomach_gurgle.mp3')}
          volume={(f) =>
            interpolate(
              f / fps,
              [0, 0.5, 4.2, 5.4],
              [0, 0.48, 0.42, 0],
              {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
            )
          }
        />
      </Sequence>
      {/* 8.8s: Subtle real male discomfort groan as Soda man winces */}
      <Sequence from={Math.round(8.8 * fps)}>
        <Audio
          src={staticFile('sfx/reel01_real/man_groan.mp3')}
          volume={0.52}
        />
      </Sequence>
      {/* 10.2s: Real calm refreshing exhale/breath as Water man smiles */}
      <Sequence from={Math.round(10.2 * fps)}>
        <Audio
          src={staticFile('sfx/reel01_real/relief_exhale.mp3')}
          volume={0.5}
        />
      </Sequence>
      {/* 12.4s: Deep serious impact thud for INFECTED! stamp */}
      <Sequence from={Math.round(12.4 * fps)}>
        <Audio
          src={staticFile('sfx/reel01/stamp_infected_impact.wav')}
          volume={0.62}
        />
      </Sequence>
      {/* 12.55s: Real crisp chime for CLEAN stamp */}
      <Sequence from={Math.round(12.55 * fps)}>
        <Audio
          src={staticFile('sfx/reel01_real/clean_chime.mp3')}
          volume={0.55}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
