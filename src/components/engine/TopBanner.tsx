import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {BIOVIEW_THEME, FB_SAFE_ZONE} from '../../types/reel';

interface TopBannerProps {
  leftWord: string;
  rightWord: string;
  middleWord?: string;
}

export const TopBanner: React.FC<TopBannerProps> = ({
  leftWord,
  rightWord,
  middleWord = 'VS',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 180, mass: 0.8},
  });
  const translateY = interpolate(pop, [0, 1], [-80, 0]);
  const scale = interpolate(pop, [0, 1], [0.85, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        top: FB_SAFE_ZONE.top + 16,
        left: 40,
        right: 40,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 18,
        transform: `translateY(${translateY}px) scale(${scale})`,
        zIndex: 50,
      }}
    >
      <div
        style={{
          backgroundColor: BIOVIEW_THEME.badAccent,
          color: BIOVIEW_THEME.white,
          padding: '14px 34px',
          borderRadius: 20,
          border: `5px solid ${BIOVIEW_THEME.outline}`,
          fontSize: 56,
          fontWeight: 900,
          letterSpacing: 2,
          fontFamily: 'system-ui, -apple-system, sans-serif',
          boxShadow: '0 10px 0 rgba(15, 23, 42, 0.7)',
        }}
      >
        {leftWord}
      </div>

      <div
        style={{
          width: 82,
          height: 82,
          borderRadius: '50%',
          backgroundColor: BIOVIEW_THEME.gold,
          color: BIOVIEW_THEME.outline,
          border: `5px solid ${BIOVIEW_THEME.outline}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 34,
          fontWeight: 900,
          fontFamily: 'system-ui, -apple-system, sans-serif',
          boxShadow: '0 8px 0 rgba(15, 23, 42, 0.7)',
        }}
      >
        {middleWord}
      </div>

      <div
        style={{
          backgroundColor: BIOVIEW_THEME.waterBlue,
          color: BIOVIEW_THEME.outline,
          padding: '14px 34px',
          borderRadius: 20,
          border: `5px solid ${BIOVIEW_THEME.outline}`,
          fontSize: 56,
          fontWeight: 900,
          letterSpacing: 2,
          fontFamily: 'system-ui, -apple-system, sans-serif',
          boxShadow: '0 10px 0 rgba(15, 23, 42, 0.7)',
        }}
      >
        {rightWord}
      </div>
    </div>
  );
};
