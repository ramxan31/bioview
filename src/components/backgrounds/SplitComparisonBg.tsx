import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BIOVIEW_THEME} from '../../types/reel';

export const SplitComparisonBg: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Left side (Bad / Risk) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          width: '50%',
          background: `radial-gradient(circle at 50% 44%, #3B1222 0%, ${BIOVIEW_THEME.badBg} 58%, #0E0710 100%)`,
        }}
      />
      {/* Right side (Good / Healthy) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          right: 0,
          width: '50%',
          background: `radial-gradient(circle at 50% 44%, #0E3A40 0%, ${BIOVIEW_THEME.goodBg} 58%, #061316 100%)`,
        }}
      />
      {/* Subtle medical grid pattern */}
      <svg
        width="1080"
        height="1920"
        style={{position: 'absolute', inset: 0, opacity: 0.08}}
      >
        <defs>
          <pattern
            id="bioview-grid"
            width="72"
            height="72"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 72 0 L 0 0 0 72"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#bioview-grid)" />
      </svg>
      {/* Crisp center divider */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: '50%',
          width: 8,
          transform: 'translateX(-50%)',
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.75) 50%, rgba(255,255,255,0.15) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};
