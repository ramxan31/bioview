import React from 'react';
import {BIOVIEW_THEME} from '../../types/reel';

interface BodyAvatarProps {
  /** 0 (lean) to 1 (high belly fat glow) */
  bellyFatGlow?: number;
  scale?: number;
}

/**
 * Clean translucent-chest 2D body silhouette inspired by BioView's anatomy visuals.
 */
export const BodyAvatar: React.FC<BodyAvatarProps> = ({
  bellyFatGlow = 0,
  scale = 1,
}) => {
  return (
    <svg width={260 * scale} height={420 * scale} viewBox="0 0 260 420">
      {/* Head */}
      <circle
        cx="130"
        cy="62"
        r="40"
        fill="#CBD5E1"
        stroke={BIOVIEW_THEME.outline}
        strokeWidth="6"
      />
      {/* Torso */}
      <path
        d="M 74 120 C 74 108 186 108 186 120 L 194 270 C 194 285 66 285 66 270 Z"
        fill="#94A3B8"
        stroke={BIOVIEW_THEME.outline}
        strokeWidth="6"
      />
      {/* Arms */}
      <rect
        x="34"
        y="128"
        width="32"
        height="130"
        rx="16"
        fill="#CBD5E1"
        stroke={BIOVIEW_THEME.outline}
        strokeWidth="6"
      />
      <rect
        x="194"
        y="128"
        width="32"
        height="130"
        rx="16"
        fill="#CBD5E1"
        stroke={BIOVIEW_THEME.outline}
        strokeWidth="6"
      />
      {/* Legs */}
      <rect
        x="78"
        y="278"
        width="40"
        height="120"
        rx="18"
        fill="#94A3B8"
        stroke={BIOVIEW_THEME.outline}
        strokeWidth="6"
      />
      <rect
        x="142"
        y="278"
        width="40"
        height="120"
        rx="18"
        fill="#94A3B8"
        stroke={BIOVIEW_THEME.outline}
        strokeWidth="6"
      />
      {/* Optional glowing belly fat zone */}
      {bellyFatGlow > 0.05 && (
        <ellipse
          cx="130"
          cy="228"
          rx={44 + bellyFatGlow * 14}
          ry={34 + bellyFatGlow * 12}
          fill="#FBBF24"
          opacity={0.3 + bellyFatGlow * 0.6}
          stroke="#F59E0B"
          strokeWidth="4"
        />
      )}
    </svg>
  );
};
