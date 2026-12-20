import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BIOVIEW_THEME} from '../../types/reel';

export const CleanStudioBg: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 42%, #183052 0%, ${BIOVIEW_THEME.bgMid} 55%, ${BIOVIEW_THEME.bgDark} 100%)`,
      }}
    >
      <svg
        width="1080"
        height="1920"
        style={{position: 'absolute', inset: 0, opacity: 0.07}}
      >
        <defs>
          <pattern
            id="clean-grid"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 80 0 L 0 0 0 80"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2"
            />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#clean-grid)" />
      </svg>
    </AbsoluteFill>
  );
};
