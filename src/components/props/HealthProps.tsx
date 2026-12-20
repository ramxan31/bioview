import React from 'react';
import {BIOVIEW_THEME} from '../../types/reel';

export const SodaCan: React.FC<{scale?: number; label?: string}> = ({
  scale = 1,
  label = 'SODA',
}) => (
  <svg width={130 * scale} height={200 * scale} viewBox="0 0 130 200">
    <rect
      x="18"
      y="20"
      width="94"
      height="160"
      rx="16"
      fill="#E11D48"
      stroke={BIOVIEW_THEME.outline}
      strokeWidth="7"
    />
    <rect x="26" y="14" width="78" height="14" rx="6" fill="#CBD5E1" stroke={BIOVIEW_THEME.outline} strokeWidth="5" />
    <rect x="26" y="172" width="78" height="12" rx="5" fill="#94A3B8" stroke={BIOVIEW_THEME.outline} strokeWidth="5" />
    <path d="M 18 76 Q 65 56 112 76 L 112 126 Q 65 146 18 126 Z" fill="#FFFFFF" opacity="0.92" />
    <text
      x="65"
      y="108"
      textAnchor="middle"
      fontFamily="system-ui, sans-serif"
      fontSize="26"
      fontWeight="900"
      fill="#BE123C"
    >
      {label}
    </text>
  </svg>
);

export const WaterGlass: React.FC<{scale?: number; fillRatio?: number}> = ({
  scale = 1,
  fillRatio = 0.8,
}) => {
  const liquidTop = 166 - Math.max(0, Math.min(1, fillRatio)) * 124;
  return (
    <svg width={130 * scale} height={200 * scale} viewBox="0 0 130 200">
      <polygon
        points="16,24 114,24 100,178 30,178"
        fill="rgba(224, 242, 254, 0.25)"
        stroke={BIOVIEW_THEME.outline}
        strokeWidth="7"
        strokeLinejoin="round"
      />
      <polygon
        points={`22,${liquidTop} 108,${liquidTop} 96,172 34,172`}
        fill="#38BDF8"
        opacity="0.92"
      />
      <line
        x1="34"
        y1="42"
        x2="44"
        y2="156"
        stroke="#FFFFFF"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.55"
      />
      <text
        x="65"
        y="124"
        textAnchor="middle"
        fontFamily="system-ui, sans-serif"
        fontSize="22"
        fontWeight="900"
        fill="#0F172A"
      >
        H2O
      </text>
    </svg>
  );
};

interface MeterBarProps {
  label: string;
  /** 0 to 100 */
  value: number;
  color: string;
}

export const MeterBar: React.FC<MeterBarProps> = ({label, value, color}) => {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div
      style={{
        width: 390,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          color: BIOVIEW_THEME.white,
          fontSize: 32,
          fontWeight: 900,
          letterSpacing: 1,
        }}
      >
        <span>{label}</span>
        <span style={{color}}>{pct}%</span>
      </div>
      <div
        style={{
          width: '100%',
          height: 36,
          backgroundColor: 'rgba(15, 23, 42, 0.85)',
          borderRadius: 999,
          border: `5px solid ${BIOVIEW_THEME.outline}`,
          overflow: 'hidden',
          padding: 4,
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: '100%',
            backgroundColor: color,
            borderRadius: 999,
          }}
        />
      </div>
    </div>
  );
};

export const StatusPill: React.FC<{
  text: string;
  bg: string;
  color?: string;
  scale?: number;
}> = ({text, bg, color = '#FFFFFF', scale = 1}) => (
  <div
    style={{
      backgroundColor: bg,
      color,
      border: `5px solid ${BIOVIEW_THEME.outline}`,
      borderRadius: 20,
      padding: '12px 30px',
      fontSize: 40,
      fontWeight: 900,
      letterSpacing: 1.5,
      fontFamily: 'system-ui, -apple-system, sans-serif',
      transform: `scale(${scale})`,
      boxShadow: '0 8px 0 rgba(15, 23, 42, 0.65)',
    }}
  >
    {text}
  </div>
);
