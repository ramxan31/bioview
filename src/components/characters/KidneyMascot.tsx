import React from 'react';
import {BIOVIEW_THEME, OrganMood} from '../../types/reel';

interface KidneyMascotProps {
  mood: OrganMood;
  /** 0 (clean) to 1 (heavily clogged/stressed) */
  clogLevel?: number;
  /** 0 (healthy) to 1 (severe visible infection / inflammation) */
  infectionLevel?: number;
  /** Animation clock in seconds (for pulsing bacteria / heat waves) */
  animPhase?: number;
  scale?: number;
  shake?: number;
}

const BacteriaBlob: React.FC<{
  cx: number;
  cy: number;
  r: number;
  opacity: number;
  phase: number;
}> = ({cx, cy, r, opacity, phase}) => {
  const bob = Math.sin(phase) * 3;
  const spikes = 7;
  const spikePts = Array.from({length: spikes * 2}, (_, i) => {
    const angle = (i * Math.PI) / spikes + phase * 0.25;
    const rad = i % 2 === 0 ? r * 1.42 : r * 0.92;
    return `${(cx + Math.cos(angle) * rad).toFixed(1)},${(cy + bob + Math.sin(angle) * rad).toFixed(1)}`;
  }).join(' ');

  return (
    <g opacity={opacity}>
      <polygon
        points={spikePts}
        fill="#84CC16"
        stroke={BIOVIEW_THEME.outline}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle cx={cx - r * 0.28} cy={cy + bob - r * 0.1} r={r * 0.18} fill="#0F172A" />
      <circle cx={cx + r * 0.28} cy={cy + bob - r * 0.1} r={r * 0.18} fill="#0F172A" />
      <path
        d={`M ${(cx - r * 0.28).toFixed(1)} ${(cy + bob + r * 0.28).toFixed(1)} Q ${cx.toFixed(1)} ${(cy + bob + r * 0.08).toFixed(1)} ${(cx + r * 0.28).toFixed(1)} ${(cy + bob + r * 0.28).toFixed(1)}`}
        fill="none"
        stroke="#0F172A"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </g>
  );
};

export const KidneyMascot: React.FC<KidneyMascotProps> = ({
  mood,
  clogLevel = 0,
  infectionLevel = 0,
  animPhase = 0,
  scale = 1,
  shake = 0,
}) => {
  const fill =
    mood === 'sparkling'
      ? '#FB7185'
      : mood === 'clogged'
        ? '#7F2E2E'
        : mood === 'struggling'
          ? '#B44B4B'
          : '#E15B64';

  const highlight =
    mood === 'sparkling' ? '#FECDD3' : mood === 'clogged' ? '#A65454' : '#F48C94';

  const inf = Math.max(0, Math.min(1, infectionLevel));
  const pulse = 1 + Math.sin(animPhase * 6) * 0.06;

  return (
    <svg
      width={360 * scale}
      height={280 * scale}
      viewBox="0 0 360 280"
      style={{
        overflow: 'visible',
        transform: shake ? `translateX(${shake}px)` : undefined,
      }}
    >
      {/* Inflamed red glow aura behind infected kidneys */}
      {inf > 0.12 && (
        <g opacity={inf * 0.55}>
          <ellipse
            cx="105"
            cy="132"
            rx={98 * pulse}
            ry={108 * pulse}
            fill="#EF4444"
            opacity="0.32"
          />
          <ellipse
            cx="255"
            cy="132"
            rx={98 * pulse}
            ry={108 * pulse}
            fill="#EF4444"
            opacity="0.32"
          />
          <ellipse
            cx="105"
            cy="132"
            rx={86 * (1 + ((animPhase * 1.4) % 1) * 0.32)}
            ry={96 * (1 + ((animPhase * 1.4) % 1) * 0.32)}
            fill="none"
            stroke="#F43F5E"
            strokeWidth="5"
            opacity={1 - ((animPhase * 1.4) % 1)}
          />
          <ellipse
            cx="255"
            cy="132"
            rx={86 * (1 + ((animPhase * 1.4 + 0.5) % 1) * 0.32)}
            ry={96 * (1 + ((animPhase * 1.4 + 0.5) % 1) * 0.32)}
            fill="none"
            stroke="#F43F5E"
            strokeWidth="5"
            opacity={1 - ((animPhase * 1.4 + 0.5) % 1)}
          />
        </g>
      )}

      {/* Connecting tubes */}
      <path
        d="M 135 150 Q 155 155 162 245"
        fill="none"
        stroke={inf > 0.4 ? '#DC2626' : '#F59E0B'}
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M 225 150 Q 205 155 198 245"
        fill="none"
        stroke={inf > 0.4 ? '#DC2626' : '#F59E0B'}
        strokeWidth="12"
        strokeLinecap="round"
      />

      {/* Left kidney bean */}
      <g transform="translate(105, 130)">
        <path
          d="M -25 -88 C -85 -90 -100 -10 -78 48 C -60 95 -8 102 22 68 C 40 46 28 18 30 -8 C 32 -32 45 -58 22 -80 C 6 -92 -8 -88 -25 -88 Z"
          fill={fill}
          stroke={BIOVIEW_THEME.outline}
          strokeWidth="7"
          strokeLinejoin="round"
        />
        <ellipse
          cx="-36"
          cy="-36"
          rx="16"
          ry="28"
          transform="rotate(-22 -36 -36)"
          fill={highlight}
          opacity="0.55"
        />
        {/* Clog spots */}
        {clogLevel > 0.15 && (
          <g fill="#3B2314" opacity={Math.min(1, clogLevel)}>
            <circle cx="-32" cy="18" r={10 + clogLevel * 6} />
            <circle cx="-4" cy="46" r={8 + clogLevel * 5} />
            {clogLevel > 0.45 && (
              <>
                <circle cx="-48" cy="-8" r={7 + clogLevel * 4} />
                <circle cx="8" cy="-42" r={6 + clogLevel * 5} />
              </>
            )}
          </g>
        )}
        {/* Inflamed red veins & infection lesions */}
        {inf > 0.15 && (
          <g opacity={inf}>
            <path
              d="M -62 -28 Q -48 -10 -56 14 M -56 14 Q -40 24 -36 44"
              fill="none"
              stroke="#DC2626"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M 10 -66 Q -6 -48 -4 -26"
              fill="none"
              stroke="#DC2626"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="-58" cy="36" r="10" fill="#A3E635" opacity="0.88" stroke="#365314" strokeWidth="3" />
            <circle cx="-26" cy="-58" r="8" fill="#84CC16" opacity="0.85" stroke="#365314" strokeWidth="3" />
          </g>
        )}
      </g>

      {/* Right kidney bean (mirrored) */}
      <g transform="translate(255, 130) scale(-1, 1)">
        <path
          d="M -25 -88 C -85 -90 -100 -10 -78 48 C -60 95 -8 102 22 68 C 40 46 28 18 30 -8 C 32 -32 45 -58 22 -80 C 6 -92 -8 -88 -25 -88 Z"
          fill={fill}
          stroke={BIOVIEW_THEME.outline}
          strokeWidth="7"
          strokeLinejoin="round"
        />
        <ellipse
          cx="-36"
          cy="-36"
          rx="16"
          ry="28"
          transform="rotate(-22 -36 -36)"
          fill={highlight}
          opacity="0.55"
        />
        {clogLevel > 0.15 && (
          <g fill="#3B2314" opacity={Math.min(1, clogLevel)}>
            <circle cx="-30" cy="24" r={10 + clogLevel * 6} />
            <circle cx="-10" cy="-16" r={7 + clogLevel * 5} />
            {clogLevel > 0.45 && (
              <>
                <circle cx="-50" cy="42" r={8 + clogLevel * 4} />
                <circle cx="4" cy="48" r={7 + clogLevel * 4} />
              </>
            )}
          </g>
        )}
        {inf > 0.15 && (
          <g opacity={inf}>
            <path
              d="M -60 -20 Q -44 -2 -54 22"
              fill="none"
              stroke="#DC2626"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="-52" cy="-42" r="9" fill="#A3E635" opacity="0.88" stroke="#365314" strokeWidth="3" />
            <circle cx="-28" cy="58" r="8" fill="#84CC16" opacity="0.85" stroke="#365314" strokeWidth="3" />
          </g>
        )}
      </g>

      {/* Cute expressive face on left kidney */}
      <g transform="translate(88, 124)">
        {mood === 'clogged' ? (
          <>
            <path d="M -26 -14 L -10 -2 M -10 -14 L -26 -2" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
            <path d="M 8 -14 L 24 -2 M 24 -14 L 8 -2" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
            <path d="M -18 26 Q 0 10 18 26" fill="none" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
          </>
        ) : mood === 'struggling' ? (
          <>
            <circle cx="-18" cy="-8" r="7" fill="#0F172A" />
            <circle cx="16" cy="-8" r="7" fill="#0F172A" />
            <path d="M -26 -24 L -10 -16" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
            <path d="M 24 -24 L 8 -16" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
            <path d="M -16 24 Q 0 12 16 24" fill="none" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="-18" cy="-10" r="8" fill="#0F172A" />
            <circle cx="-15" cy="-13" r="3" fill="#FFFFFF" />
            <circle cx="16" cy="-10" r="8" fill="#0F172A" />
            <circle cx="19" cy="-13" r="3" fill="#FFFFFF" />
            <path
              d="M -18 14 Q 0 32 18 14"
              fill="none"
              stroke="#0F172A"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </>
        )}
      </g>

      {/* Cute expressive face on right kidney */}
      <g transform="translate(272, 124)">
        {mood === 'clogged' ? (
          <>
            <path d="M -24 -14 L -8 -2 M -8 -14 L -24 -2" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
            <path d="M 10 -14 L 26 -2 M 26 -14 L 10 -2" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
            <path d="M -16 26 Q 2 10 20 26" fill="none" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
          </>
        ) : mood === 'struggling' ? (
          <>
            <circle cx="-16" cy="-8" r="7" fill="#0F172A" />
            <circle cx="18" cy="-8" r="7" fill="#0F172A" />
            <path d="M -16 24 Q 2 12 18 24" fill="none" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="-16" cy="-10" r="8" fill="#0F172A" />
            <circle cx="-13" cy="-13" r="3" fill="#FFFFFF" />
            <circle cx="18" cy="-10" r="8" fill="#0F172A" />
            <circle cx="21" cy="-13" r="3" fill="#FFFFFF" />
            <path
              d="M -16 14 Q 2 32 20 14"
              fill="none"
              stroke="#0F172A"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </>
        )}
      </g>

      {/* Sweat drop when struggling/clogged */}
      {(mood === 'struggling' || mood === 'clogged') && (
        <path
          d="M 46 68 Q 34 90 46 102 Q 58 90 46 68 Z"
          fill="#38BDF8"
          stroke={BIOVIEW_THEME.outline}
          strokeWidth="4"
        />
      )}

      {/* Animated spiky bacteria germs + fever waves during infection */}
      {inf > 0.2 && (
        <g>
          <BacteriaBlob cx={26} cy={46} r={14} opacity={inf} phase={animPhase * 4.2} />
          <BacteriaBlob cx={332} cy={62} r={13} opacity={inf} phase={animPhase * 3.8 + 1.5} />
          {inf > 0.5 && (
            <>
              <BacteriaBlob cx={180} cy={38} r={12} opacity={Math.min(1, (inf - 0.35) * 1.8)} phase={animPhase * 5.0 + 3.0} />
              <BacteriaBlob cx={42} cy={222} r={11} opacity={Math.min(1, (inf - 0.4) * 1.8)} phase={animPhase * 4.6 + 0.7} />
              <BacteriaBlob cx={318} cy={226} r={11} opacity={Math.min(1, (inf - 0.4) * 1.8)} phase={animPhase * 4.1 + 2.2} />
            </>
          )}
          {inf > 0.6 && (
            <g fill="none" stroke="#FB7185" strokeWidth="4.5" strokeLinecap="round" opacity={(inf - 0.5) * 1.6}>
              <path
                d={`M 90 ${26 + Math.sin(animPhase * 5) * 4} Q 80 10 90 -6 Q 100 -22 90 -36`}
              />
              <path
                d={`M 270 ${26 + Math.cos(animPhase * 5) * 4} Q 260 10 270 -6 Q 280 -22 270 -36`}
              />
            </g>
          )}
        </g>
      )}

      {/* Sparkles when healthy/sparkling */}
      {mood === 'sparkling' && (
        <g fill="#FDE047" stroke={BIOVIEW_THEME.outline} strokeWidth="3">
          <path d="M 30 40 L 36 58 L 54 64 L 36 70 L 30 88 L 24 70 L 6 64 L 24 58 Z" />
          <path d="M 326 24 L 331 38 L 345 43 L 331 48 L 326 62 L 321 48 L 307 43 L 321 38 Z" />
        </g>
      )}
    </svg>
  );
};
