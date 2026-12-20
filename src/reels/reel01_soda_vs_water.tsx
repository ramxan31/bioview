import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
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

const IMAGE_W = 560;
const IMAGE_H = 996;
const IMAGE_TOP = 290;

const FloatingGerm: React.FC<{
  x: number;
  y: number;
  r: number;
  opacity: number;
  phase: number;
}> = ({x, y, r, opacity, phase}) => {
  const dx = Math.sin(phase * 0.9) * 8;
  const dy = Math.cos(phase * 1.1) * 7;
  const spikes = 7;
  const pts = Array.from({length: spikes * 2}, (_, i) => {
    const a = (i * Math.PI) / spikes + phase * 0.3;
    const rad = i % 2 === 0 ? r * 1.4 : r * 0.88;
    return `${(Math.cos(a) * rad).toFixed(1)},${(Math.sin(a) * rad).toFixed(1)}`;
  }).join(' ');

  return (
    <svg
      width={r * 3.4}
      height={r * 3.4}
      viewBox={`${-r * 1.7} ${-r * 1.7} ${r * 3.4} ${r * 3.4}`}
      style={{
        position: 'absolute',
        left: x + dx - r * 1.7,
        top: y + dy - r * 1.7,
        opacity,
        pointerEvents: 'none',
      }}
    >
      <polygon
        points={pts}
        fill="#A3E635"
        stroke="#1A2E05"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx={-r * 0.25} cy={-r * 0.1} r={r * 0.16} fill="#0F172A" />
      <circle cx={r * 0.25} cy={-r * 0.1} r={r * 0.16} fill="#0F172A" />
    </svg>
  );
};

const SparkleStar: React.FC<{
  x: number;
  y: number;
  size: number;
  opacity: number;
  phase: number;
}> = ({x, y, size, opacity, phase}) => {
  const s = size * (0.75 + 0.35 * Math.sin(phase * 2.4));
  return (
    <svg
      width={size * 2}
      height={size * 2}
      viewBox="-24 -24 48 48"
      style={{
        position: 'absolute',
        left: x - size,
        top: y - size,
        opacity: opacity * (0.55 + 0.45 * Math.sin(phase * 2.1)),
        transform: `scale(${s / size})`,
        pointerEvents: 'none',
      }}
    >
      <path
        d="M 0 -20 L 5 -5 L 20 0 L 5 5 L 0 20 L -5 5 L -20 0 L -5 -5 Z"
        fill="#67E8F9"
      />
    </svg>
  );
};

/**
 * BioView Reel #01 (Wordless, 1080x1920 @ 30fps, 20s loop)
 * Photorealistic transparent-glass-body twin comparison: SODA vs WATER
 *
 * Beat sheet (20s):
 * - 0.0–2.0s:  Hook — "SODA vs WATER" banner slams in, soda can opens
 * - 2.0–6.5s:  Active drinking — luminous cola / water pulses travel down esophagus
 * - 6.5–12.4s: Transformation — Stage 1 cross-fades to Stage 2 (infected vs glowing clean)
 * - 12.4–17.5s: Payoff — subtle push-in zoom toward kidneys, INFECTED! vs CLEAN ✓ stamps
 * - 17.5–20.0s: Smooth breathing loop tail
 */
export const Reel01SodaVsWater: React.FC<Reel01Props> = ({
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // Stage 1 -> Stage 2 cross-fade (dramatic reveal between 6.0s and 12.0s)
  const stage2Opacity = interpolate(t, [6.0, 12.0], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // Breathing & subtle kidney push-in zoom (peaks around payoff)
  const breath = Math.sin(t * Math.PI * 0.7) * 0.012;
  const zoom =
    interpolate(t, [6.8, 13.5, 18.0, 20.0], [1, 1.09, 1.09, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.quad),
    }) + breath;

  // Micro-shake on the Soda panel during heavy infection buildup
  const sodaShake =
    t >= 9.0 && t <= 13.8
      ? Math.sin(frame * 1.9) * interpolate(t, [9.0, 11.4, 13.8], [0, 6, 0])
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

  // Flowing esophagus pulse dots (1.8s -> 9.8s)
  const flowActive = t >= 1.8 && t <= 9.8;
  const flowProgress = (t * 0.95) % 1;
  const flowProgress2 = (t * 0.95 + 0.5) % 1;

  // Infection aura & bacteria intensity (6.2s -> 20.0s)
  const infectionIntensity = interpolate(t, [6.2, 12.0], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const redPulse = 0.5 + 0.5 * Math.sin(t * 5.2);

  // Clean glow & sparkles intensity
  const cleanIntensity = interpolate(t, [6.5, 11.8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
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

  // Esophagus coordinates inside the 560x996 image frame
  const flowX = 290;
  const flowYStart = 420;
  const flowYEnd = 635;

  return (
    <AbsoluteFill style={{backgroundColor: BIOVIEW_THEME.bgDark}}>
      {/* LEFT HALF: SODA */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: 540,
          overflow: 'hidden',
          background: 'linear-gradient(180deg, #16090F 0%, #200C15 48%, #0E060A 100%)',
        }}
      >
        {/* Human frame container */}
        <div
          style={{
            position: 'absolute',
            left: (540 - IMAGE_W) / 2,
            top: IMAGE_TOP,
            width: IMAGE_W,
            height: IMAGE_H,
            transform: `translateX(${sodaShake}px) scale(${zoom})`,
            transformOrigin: '50% 72%',
          }}
        >
          <Img
            src={staticFile('assets/reel01/soda-stage1.jpg')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              maskImage:
                'linear-gradient(180deg, transparent 0%, black 12%, black 88%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(180deg, transparent 0%, black 12%, black 88%, transparent 100%)',
            }}
          />
          <Img
            src={staticFile('assets/reel01/soda-stage2.jpg')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: stage2Opacity,
              maskImage:
                'linear-gradient(180deg, transparent 0%, black 12%, black 88%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(180deg, transparent 0%, black 12%, black 88%, transparent 100%)',
            }}
          />

          {/* Flowing cola pulse inside esophagus */}
          {flowActive && (
            <>
              <div
                style={{
                  position: 'absolute',
                  left: flowX - 9,
                  top: flowYStart + flowProgress * (flowYEnd - flowYStart),
                  width: 18,
                  height: 36,
                  borderRadius: 999,
                  background: 'radial-gradient(circle, #F59E0B 0%, #92400E 70%, transparent 100%)',
                  opacity: 0.8,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: flowX - 7,
                  top: flowYStart + flowProgress2 * (flowYEnd - flowYStart),
                  width: 14,
                  height: 28,
                  borderRadius: 999,
                  background: 'radial-gradient(circle, #D97706 0%, #78350F 70%, transparent 100%)',
                  opacity: 0.7,
                }}
              />
            </>
          )}

          {/* Pulsing red inflammation aura on both kidneys */}
          {infectionIntensity > 0.05 && (
            <>
              <div
                style={{
                  position: 'absolute',
                  left: 162,
                  top: 720,
                  width: 118,
                  height: 150,
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle, rgba(244,63,94,0.65) 0%, rgba(220,38,38,0.28) 45%, transparent 72%)',
                  opacity: infectionIntensity * (0.45 + 0.45 * redPulse),
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: 300,
                  top: 720,
                  width: 118,
                  height: 150,
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle, rgba(244,63,94,0.65) 0%, rgba(220,38,38,0.28) 45%, transparent 72%)',
                  opacity: infectionIntensity * (0.45 + 0.45 * redPulse),
                }}
              />
              {/* Animated spiky bacteria germs floating around kidneys */}
              <FloatingGerm x={175} y={760} r={11} opacity={infectionIntensity} phase={t * 3.1} />
              <FloatingGerm x={402} y={755} r={10} opacity={infectionIntensity} phase={t * 2.7 + 1.4} />
              <FloatingGerm x={215} y={845} r={9} opacity={infectionIntensity * 0.9} phase={t * 3.4 + 2.5} />
              <FloatingGerm x={365} y={845} r={10} opacity={infectionIntensity * 0.9} phase={t * 2.9 + 0.8} />
            </>
          )}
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

      {/* RIGHT HALF: WATER */}
      <div
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          bottom: 0,
          width: 540,
          overflow: 'hidden',
          background: 'linear-gradient(180deg, #071316 0%, #0C252B 48%, #061013 100%)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: (540 - IMAGE_W) / 2,
            top: IMAGE_TOP,
            width: IMAGE_W,
            height: IMAGE_H,
            transform: `scale(${zoom})`,
            transformOrigin: '50% 72%',
          }}
        >
          <Img
            src={staticFile('assets/reel01/water-stage1.jpg')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              maskImage:
                'linear-gradient(180deg, transparent 0%, black 12%, black 88%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(180deg, transparent 0%, black 12%, black 88%, transparent 100%)',
            }}
          />
          <Img
            src={staticFile('assets/reel01/water-stage2.jpg')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: stage2Opacity,
              maskImage:
                'linear-gradient(180deg, transparent 0%, black 12%, black 88%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(180deg, transparent 0%, black 12%, black 88%, transparent 100%)',
            }}
          />

          {/* Flowing crystal water pulse inside esophagus */}
          {flowActive && (
            <>
              <div
                style={{
                  position: 'absolute',
                  left: flowX - 9,
                  top: flowYStart + flowProgress * (flowYEnd - flowYStart),
                  width: 18,
                  height: 36,
                  borderRadius: 999,
                  background: 'radial-gradient(circle, #E0F2FE 0%, #38BDF8 65%, transparent 100%)',
                  opacity: 0.9,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: flowX - 7,
                  top: flowYStart + flowProgress2 * (flowYEnd - flowYStart),
                  width: 14,
                  height: 28,
                  borderRadius: 999,
                  background: 'radial-gradient(circle, #BAE6FD 0%, #0EA5E9 65%, transparent 100%)',
                  opacity: 0.78,
                }}
              />
            </>
          )}

          {/* Clean hydration sparkles around kidneys */}
          {cleanIntensity > 0.05 && (
            <>
              <SparkleStar x={180} y={740} size={18} opacity={cleanIntensity} phase={t * 2.2} />
              <SparkleStar x={402} y={735} size={18} opacity={cleanIntensity} phase={t * 2.0 + 1.2} />
              <SparkleStar x={215} y={845} size={14} opacity={cleanIntensity} phase={t * 2.5 + 2.4} />
              <SparkleStar x={365} y={848} size={14} opacity={cleanIntensity} phase={t * 2.3 + 0.6} />
            </>
          )}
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

      {/* Crisp center split divider */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: '50%',
          width: 6,
          transform: 'translateX(-50%)',
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.85) 50%, rgba(255,255,255,0.12) 100%)',
          zIndex: 45,
        }}
      />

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
      {/* 3.8s: Real second gulp synced with esophagus flow */}
      <Sequence from={Math.round(3.8 * fps)}>
        <Audio src={staticFile('sfx/reel01_real/gulp.mp3')} volume={0.68} />
      </Sequence>
      {/* 5.6s: Real third swallow right before kidney transformation */}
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
