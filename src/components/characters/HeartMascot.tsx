import React from 'react';
import {BIOVIEW_THEME, OrganMood} from '../../types/reel';

interface HeartMascotProps {
  mood: OrganMood;
  beatScale?: number;
  scale?: number;
}

export const HeartMascot: React.FC<HeartMascotProps> = ({
  mood,
  beatScale = 1,
  scale = 1,
}) => {
  const fill =
    mood === 'clogged'
      ? '#991B1B'
      : mood === 'struggling'
        ? '#DC2626'
        : '#F43F5E';

  return (
    <svg
      width={240 * scale}
      height={240 * scale}
      viewBox="0 0 240 240"
      style={{
        overflow: 'visible',
        transform: `scale(${beatScale})`,
      }}
    >
      <path
        d="M 120 205 C 40 155 20 100 20 68 C 20 35 48 16 78 16 C 98 16 112 28 120 44 C 128 28 142 16 162 16 C 192 16 220 35 220 68 C 220 100 200 155 120 205 Z"
        fill={fill}
        stroke={BIOVIEW_THEME.outline}
        strokeWidth="7"
        strokeLinejoin="round"
      />
      <ellipse cx="70" cy="64" rx="18" ry="12" transform="rotate(-35 70 64)" fill="#FDA4AF" opacity="0.6" />
      <circle cx="88" cy="100" r="9" fill="#0F172A" />
      <circle cx="152" cy="100" r="9" fill="#0F172A" />
      <path
        d={
          mood === 'happy' || mood === 'sparkling'
            ? 'M 95 130 Q 120 154 145 130'
            : 'M 95 144 Q 120 124 145 144'
        }
        fill="none"
        stroke="#0F172A"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
};
