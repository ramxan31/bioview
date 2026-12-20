import React from 'react';
import {BIOVIEW_THEME, FB_SAFE_ZONE} from '../../types/reel';

export const BioViewWatermark: React.FC = () => {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: FB_SAFE_ZONE.bottom + 14,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 40,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          backgroundColor: 'rgba(11, 18, 32, 0.72)',
          border: `3px solid rgba(56, 189, 248, 0.45)`,
          padding: '8px 24px',
          borderRadius: 999,
          fontFamily: 'system-ui, -apple-system, sans-serif',
          fontSize: 28,
          fontWeight: 800,
          color: BIOVIEW_THEME.white,
          letterSpacing: 1.5,
        }}
      >
        <span
          style={{
            width: 14,
            height: 14,
            borderRadius: '50%',
            backgroundColor: BIOVIEW_THEME.goodBright,
            display: 'inline-block',
          }}
        />
        BioView
      </div>
    </div>
  );
};
