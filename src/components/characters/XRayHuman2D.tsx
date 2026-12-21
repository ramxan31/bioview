import React from 'react';

export interface XRayHuman2DProps {
  /** 'soda' or 'water' */
  variant: 'soda' | 'water';
  /** 0 (neutral/starting) -> 1 (full reaction: wince+infected OR smile+clean) */
  reactionLevel: number;
  /** 0 (hand resting slightly away) -> 1 (can/glass raised directly to mouth) */
  drinkLift: number;
  /** 0 (empty) -> 1 (full stomach liquid level) */
  stomachFill: number;
  /** Continuous time in seconds for organic animations */
  time: number;
  /** Optional micro-shake horizontal offset in px */
  shake?: number;
  /** Optional unique id suffix for SVG defs */
  idPrefix: string;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * Math.max(0, Math.min(1, t));

const hexToRgb = (hex: string): [number, number, number] => {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
};

const lerpColor = (hexA: string, hexB: string, t: number): string => {
  const k = Math.max(0, Math.min(1, t));
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const r = Math.round(lerp(r1, r2, k));
  const g = Math.round(lerp(g1, g2, k));
  const b = Math.round(lerp(b1, b2, k));
  return `rgb(${r}, ${g}, ${b})`;
};

const GermIcon: React.FC<{
  x: number;
  y: number;
  r: number;
  phase: number;
  opacity: number;
}> = ({x, y, r, phase, opacity}) => {
  const dx = Math.sin(phase * 1.3) * 6;
  const dy = Math.cos(phase * 1.7) * 5;
  const spikes = 8;
  const pts = Array.from({length: spikes * 2}, (_, i) => {
    const a = (i * Math.PI) / spikes + phase * 0.4;
    const rad = i % 2 === 0 ? r * 1.38 : r * 0.86;
    return `${(x + dx + Math.cos(a) * rad).toFixed(1)},${(y + dy + Math.sin(a) * rad).toFixed(1)}`;
  }).join(' ');

  return (
    <g opacity={opacity}>
      <polygon
        points={pts}
        fill="#A3E635"
        stroke="#1A2E05"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx={x + dx - r * 0.28} cy={y + dy - r * 0.14} r={r * 0.18} fill="#ECFCCB" opacity="0.9" />
      <circle cx={x + dx + r * 0.25} cy={y + dy + r * 0.22} r={r * 0.14} fill="#4D7C0F" />
    </g>
  );
};

const Sparkle: React.FC<{
  x: number;
  y: number;
  size: number;
  phase: number;
  opacity: number;
}> = ({x, y, size, phase, opacity}) => {
  const s = size * (0.72 + 0.38 * Math.sin(phase * 2.5));
  const op = opacity * (0.55 + 0.45 * Math.sin(phase * 2.1));
  return (
    <g transform={`translate(${x}, ${y}) scale(${s / 20})`} opacity={op}>
      <path
        d="M 0 -20 L 4.8 -4.8 L 20 0 L 4.8 4.8 L 0 20 L -4.8 4.8 L -20 0 L -4.8 -4.8 Z"
        fill="#67E8F9"
      />
      <circle cx="0" cy="0" r="3.2" fill="#FFFFFF" />
    </g>
  );
};

/**
 * Pure 2D Vector Medical X-Ray Human (Kurzgesagt / BioView clean style).
 * Zero AI-generated images — 100% crisp SVG with articulated drinking arm,
 * animated internal esophagus flow, stomach fill, and anatomical kidneys.
 */
export const XRayHuman2D: React.FC<XRayHuman2DProps> = ({
  variant,
  reactionLevel,
  drinkLift,
  stomachFill,
  time,
  shake = 0,
  idPrefix,
}) => {
  const isSoda = variant === 'soda';
  const rx = Math.max(0, Math.min(1, reactionLevel));
  const lift = Math.max(0, Math.min(1, drinkLift));
  const fill = Math.max(0, Math.min(1, stomachFill));

  // Subtle idle breathing
  const breathY = Math.sin(time * 2.1) * 2.5;

  // Natural blinking every ~3.6 seconds
  const blinkCycle = time % 3.6;
  const isBlinking = blinkCycle > 3.42;

  // Kidney color transition (healthy coral -> inflamed dark crimson OR glowing fresh rose)
  const kidneyTopColor = isSoda
    ? lerpColor('#F47272', '#B91C1C', rx)
    : lerpColor('#F47272', '#FB7185', rx);
  const kidneyBottomColor = isSoda
    ? lerpColor('#BE4B4B', '#58111A', rx)
    : lerpColor('#C04D5A', '#E11D48', rx * 0.45);
  const kidneyOutline = isSoda ? lerpColor('#7F1D1D', '#450A0A', rx) : '#881337';

  // Liquid color palette
  const liquidTop = isSoda ? '#D97706' : '#7DD3FC';
  const liquidBottom = isSoda ? '#451A03' : '#0284C7';
  const glowColor = isSoda ? '#F43F5E' : '#22D3EE';
  const shirtFill = isSoda ? '#1C191F' : '#132028';
  const rimStroke = isSoda ? 'rgba(248, 113, 113, 0.35)' : 'rgba(103, 232, 249, 0.38)';

  // Direct IK-style hand position so the rim of the can/glass EXACTLY meets the lips (250, 204)
  const handX = lerp(164, 214, lift);
  const handY = lerp(296, 224, lift);
  const drinkTilt = lerp(8, 60, lift);
  const headTiltDeg = lerp(0, -6.5, lift);
  const isSipping = lift > 0.6;

  // Water glass visibly empties as the stomach fills
  const glassFill = lerp(0.9, 0.22, fill);

  // Forearm vector from elbow (120, 434) to hand grip (handX, handY)
  const armDx = handX - 120;
  const armDy = handY - 434;
  const armLen = Math.hypot(armDx, armDy) || 1;
  const nx = (-armDy / armLen) * 18;
  const ny = (armDx / armLen) * 18;

  // Stomach liquid vertical level (inside viewBox coordinates 420..585)
  const stomachLiquidY = lerp(586, 468, fill);
  const waveShift = Math.sin(time * 4.2) * 5;

  // Esophagus flowing droplet progress
  const drop1 = (time * 1.15) % 1;
  const drop2 = (time * 1.15 + 0.5) % 1;
  const flowVisible = fill > 0.04 && fill < 0.99;

  // Pulsing red warning wave for soda kidney inflammation
  const pulseA = (time * 1.25) % 1;
  const pulseB = (time * 1.25 + 0.5) % 1;
  const inflammationPulse = 0.5 + 0.5 * Math.sin(time * 5.8);

  // Skin gradient
  const skinLight = '#F2C19E';
  const skinDark = '#C98A63';

  return (
    <svg
      width={500}
      height={880}
      viewBox="0 0 500 880"
      style={{
        overflow: 'visible',
        transform: `translate(${shake}px, ${breathY}px)`,
      }}
    >
      <defs>
        <linearGradient id={`${idPrefix}-skin`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={skinLight} />
          <stop offset="100%" stopColor={skinDark} />
        </linearGradient>

        <linearGradient id={`${idPrefix}-hair`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2B2421" />
          <stop offset="100%" stopColor="#141110" />
        </linearGradient>

        <linearGradient id={`${idPrefix}-torso`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={shirtFill} />
          <stop offset="65%" stopColor={isSoda ? '#140B10' : '#0B171D'} />
          <stop offset="100%" stopColor={isSoda ? '#0D060A' : '#050C0F'} stopOpacity="0.15" />
        </linearGradient>

        <linearGradient id={`${idPrefix}-liquid`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={liquidTop} />
          <stop offset="100%" stopColor={liquidBottom} />
        </linearGradient>

        <linearGradient id={`${idPrefix}-kidney`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={kidneyTopColor} />
          <stop offset="100%" stopColor={kidneyBottomColor} />
        </linearGradient>

        <radialGradient id={`${idPrefix}-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={glowColor} stopOpacity="0.65" />
          <stop offset="55%" stopColor={glowColor} stopOpacity="0.22" />
          <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
        </radialGradient>

        <clipPath id={`${idPrefix}-stomach-clip`}>
          <path d="M 234 398 C 234 432 222 446 218 468 C 210 506 238 566 286 572 C 330 578 358 538 350 494 C 344 460 318 446 292 452 C 276 456 266 446 266 420 L 266 398 Z" />
        </clipPath>

        <linearGradient id={`${idPrefix}-can`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9F1239" />
          <stop offset="35%" stopColor="#E11D48" />
          <stop offset="70%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#881337" />
        </linearGradient>

        <linearGradient id={`${idPrefix}-glass`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(224,242,254,0.45)" />
          <stop offset="50%" stopColor="rgba(186,230,253,0.18)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.42)" />
        </linearGradient>
      </defs>

      {/* === LEFT-SIDE (VIEWER RIGHT) RESTING ARM === */}
      <g>
        <path
          d="M 358 292 L 392 426 L 404 590 C 406 608 380 612 374 592 L 352 438 L 328 320 Z"
          fill={`url(#${idPrefix}-skin)`}
          stroke="#0F172A"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Sleeve */}
        <path
          d="M 332 276 C 362 282 390 302 398 358 L 344 378 L 322 316 Z"
          fill={shirtFill}
          stroke="#0F172A"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </g>

      {/* === TORSO & X-RAY WINDOW === */}
      <g>
        {/* Neck */}
        <path
          d="M 218 224 L 218 282 L 282 282 L 282 224 Z"
          fill={`url(#${idPrefix}-skin)`}
          stroke="#0F172A"
          strokeWidth="4"
        />
        {/* Neck shadow */}
        <ellipse cx="250" cy="240" rx="28" ry="11" fill="#8C5336" opacity="0.28" />

        {/* T-Shirt / Torso Silhouette */}
        <path
          d="M 146 280 C 176 266 210 264 250 264 C 290 264 324 266 354 280 L 368 410 L 356 760 L 144 760 L 132 410 Z"
          fill={`url(#${idPrefix}-torso)`}
          stroke={rimStroke}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Collar rim */}
        <path
          d="M 206 266 Q 250 298 294 266"
          fill="none"
          stroke="#334155"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Subtle X-Ray Spine */}
        <g opacity="0.22">
          {Array.from({length: 11}, (_, i) => (
            <rect
              key={i}
              x="240"
              y={334 + i * 32}
              width="20"
              height="22"
              rx="6"
              fill={isSoda ? '#FECDD3' : '#BAE6FD'}
            />
          ))}
        </g>

        {/* Subtle X-Ray Ribcage Lines */}
        <g fill="none" stroke={isSoda ? '#FDA4AF' : '#A5F3FC'} strokeLinecap="round" opacity="0.2">
          {[336, 368, 400, 432, 464].map((ry, idx) => {
            const w = 82 + Math.sin((idx / 4) * Math.PI) * 16;
            return (
              <React.Fragment key={ry}>
                <path d={`M 234 ${ry} Q ${234 - w} ${ry - 10} ${234 - w + 10} ${ry + 22}`} strokeWidth="10" />
                <path d={`M 266 ${ry} Q ${266 + w} ${ry - 10} ${266 + w - 10} ${ry + 22}`} strokeWidth="10" />
              </React.Fragment>
            );
          })}
        </g>

        {/* Translucent glass cavity highlight */}
        <ellipse
          cx="250"
          cy="505"
          rx="106"
          ry="188"
          fill={`url(#${idPrefix}-aura)`}
          opacity={0.14 + rx * 0.24}
        />

        {/* === INTERNAL ANATOMY === */}
        {/* Esophagus outer glass tube */}
        <path
          d="M 236 276 L 236 420 L 264 420 L 264 276 Z"
          fill="rgba(255,255,255,0.08)"
          stroke={isSoda ? 'rgba(254,205,211,0.45)' : 'rgba(186,230,253,0.52)'}
          strokeWidth="3"
        />
        {/* Esophagus inner liquid stream */}
        {fill > 0.02 && (
          <path
            d="M 241 278 L 241 422 L 259 422 L 259 278 Z"
            fill={`url(#${idPrefix}-liquid)`}
            opacity={0.62}
          />
        )}
        {/* Animated liquid swallow pulses moving down esophagus */}
        {flowVisible && (
          <>
            <ellipse
              cx="250"
              cy={lerp(286, 424, drop1)}
              rx="10"
              ry="20"
              fill={isSoda ? '#FBBF24' : '#E0F2FE'}
              opacity="0.9"
            />
            <ellipse
              cx="250"
              cy={lerp(286, 424, drop2)}
              rx="8"
              ry="16"
              fill={isSoda ? '#F59E0B' : '#7DD3FC'}
              opacity="0.82"
            />
          </>
        )}

        {/* Duodenum / connection tube from stomach down toward kidneys */}
        <path
          d="M 222 520 C 194 522 184 552 204 576 C 224 600 248 594 250 618"
          fill="none"
          stroke={isSoda ? 'rgba(254,205,211,0.38)' : 'rgba(186,230,253,0.42)'}
          strokeWidth="18"
          strokeLinecap="round"
        />
        {fill > 0.25 && (
          <path
            d="M 222 520 C 194 522 184 552 204 576 C 224 600 248 594 250 618"
            fill="none"
            stroke={`url(#${idPrefix}-liquid)`}
            strokeWidth="11"
            strokeLinecap="round"
            opacity={Math.min(0.88, fill)}
          />
        )}

        {/* Glass Stomach Container */}
        <path
          d="M 234 398 C 234 432 222 446 218 468 C 210 506 238 566 286 572 C 330 578 358 538 350 494 C 344 460 318 446 292 452 C 276 456 266 446 266 420 L 266 398 Z"
          fill="rgba(255,255,255,0.08)"
          stroke={isSoda ? 'rgba(254,205,211,0.58)' : 'rgba(186,230,253,0.65)'}
          strokeWidth="3.5"
        />

        {/* Animated Liquid inside Stomach (clipped) */}
        <g clipPath={`url(#${idPrefix}-stomach-clip)`}>
          <path
            d={`M 180 ${stomachLiquidY + waveShift} Q 250 ${stomachLiquidY - waveShift * 1.4} 320 ${stomachLiquidY + waveShift * 0.6} T 400 ${stomachLiquidY} L 400 620 L 180 620 Z`}
            fill={`url(#${idPrefix}-liquid)`}
            opacity="0.94"
          />
          {/* Surface foam/sheen line */}
          <path
            d={`M 180 ${stomachLiquidY + waveShift} Q 250 ${stomachLiquidY - waveShift * 1.4} 320 ${stomachLiquidY + waveShift * 0.6} T 400 ${stomachLiquidY}`}
            fill="none"
            stroke={isSoda ? '#FDE68A' : '#E0F2FE'}
            strokeWidth="4"
            opacity="0.78"
          />
          {/* Rising bubbles inside liquid */}
          {fill > 0.15 &&
            [0, 1, 2, 3, 4, 5].map((bi) => {
              const bx = 236 + bi * 20;
              const cycle = (time * (0.9 + bi * 0.15) + bi * 0.37) % 1;
              const by = lerp(566, stomachLiquidY + 6, cycle);
              return (
                <circle
                  key={bi}
                  cx={bx + Math.sin(time * 3 + bi) * 4}
                  cy={by}
                  r={isSoda ? 3.8 : 3.1}
                  fill={isSoda ? '#FEF3C7' : '#FFFFFF'}
                  opacity={0.75 * (1 - cycle * 0.5)}
                />
              );
            })}
        </g>

        {/* Glass specular highlight on stomach */}
        <path
          d="M 294 468 C 322 468 338 488 336 518"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.32"
        />

        {/* === KIDNEY GLOW / WARNING OR HYDRATION RINGS === */}
        {isSoda && rx > 0.08 && (
          <g opacity={rx}>
            <ellipse
              cx="190"
              cy="666"
              rx={56 + inflammationPulse * 8}
              ry={68 + inflammationPulse * 8}
              fill={`url(#${idPrefix}-aura)`}
            />
            <ellipse
              cx="310"
              cy="666"
              rx={56 + inflammationPulse * 8}
              ry={68 + inflammationPulse * 8}
              fill={`url(#${idPrefix}-aura)`}
            />
            {/* Expanding red warning sonar rings */}
            <ellipse
              cx="190"
              cy="666"
              rx={46 + pulseA * 32}
              ry={58 + pulseA * 32}
              fill="none"
              stroke="#FB7185"
              strokeWidth="3.5"
              opacity={(1 - pulseA) * 0.72}
            />
            <ellipse
              cx="310"
              cy="666"
              rx={46 + pulseB * 32}
              ry={58 + pulseB * 32}
              fill="none"
              stroke="#FB7185"
              strokeWidth="3.5"
              opacity={(1 - pulseB) * 0.72}
            />
          </g>
        )}

        {!isSoda && rx > 0.08 && (
          <g opacity={rx}>
            <ellipse cx="190" cy="666" rx="58" ry="68" fill={`url(#${idPrefix}-aura)`} />
            <ellipse cx="310" cy="666" rx="58" ry="68" fill={`url(#${idPrefix}-aura)`} />
            {/* Smooth cyan hydration ripple rings */}
            <ellipse
              cx="190"
              cy="666"
              rx={46 + pulseA * 34}
              ry={58 + pulseA * 34}
              fill="none"
              stroke="#67E8F9"
              strokeWidth="3.5"
              opacity={(1 - pulseA) * 0.68}
            />
            <ellipse
              cx="310"
              cy="666"
              rx={46 + pulseB * 34}
              ry={58 + pulseB * 34}
              fill="none"
              stroke="#67E8F9"
              strokeWidth="3.5"
              opacity={(1 - pulseB) * 0.68}
            />
          </g>
        )}

        {/* Ureters (tubes exiting kidneys) */}
        <path
          d="M 212 678 Q 224 686 226 756"
          fill="none"
          stroke={isSoda ? lerpColor('#FDA4AF', '#991B1B', rx) : '#FCA5A5'}
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M 288 678 Q 276 686 274 756"
          fill="none"
          stroke={isSoda ? lerpColor('#FDA4AF', '#991B1B', rx) : '#FCA5A5'}
          strokeWidth="9"
          strokeLinecap="round"
        />

        {/* Central renal vessels (subtle medical detail) */}
        <path d="M 212 652 L 244 652 M 288 652 L 256 652" stroke="#3B82F6" strokeWidth="6" opacity="0.65" />
        <path d="M 212 664 L 244 664 M 288 664 L 256 664" stroke="#EF4444" strokeWidth="6" opacity="0.72" />
        <rect x="242" y="616" width="8" height="122" rx="4" fill="#EF4444" opacity="0.6" />
        <rect x="252" y="616" width="8" height="122" rx="4" fill="#3B82F6" opacity="0.55" />

        {/* === LEFT ANATOMICAL KIDNEY (sleek medical shading, no cartoon eyes) === */}
        <g transform="translate(190, 666)">
          <path
            d="M -10 -50 C -44 -52 -52 -8 -40 28 C -30 56 -2 60 14 40 C 24 26 16 10 18 -6 C 19 -20 26 -34 12 -46 C 4 -52 -2 -50 -10 -50 Z"
            fill={`url(#${idPrefix}-kidney)`}
            stroke={kidneyOutline}
            strokeWidth="3.5"
          />
          <ellipse
            cx="-16"
            cy="-20"
            rx="9"
            ry="18"
            transform="rotate(-18 -16 -20)"
            fill="#FFFFFF"
            opacity="0.28"
          />
          {/* Inflamed veins & toxic specks on Soda side */}
          {isSoda && rx > 0.12 && (
            <g opacity={rx}>
              <path
                d="M -28 -16 Q -18 -2 -24 14 M -24 14 Q -14 22 -12 34"
                fill="none"
                stroke="#FCA5A5"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.65"
              />
              <circle cx="-26" cy="20" r="6" fill="#A3E635" opacity="0.88" />
              <circle cx="-8" cy="-30" r="5" fill="#BEF264" opacity="0.85" />
              <circle cx="6" cy="28" r="4.5" fill="#84CC16" opacity="0.82" />
            </g>
          )}
        </g>

        {/* === RIGHT ANATOMICAL KIDNEY (mirrored) === */}
        <g transform="translate(310, 666) scale(-1, 1)">
          <path
            d="M -10 -50 C -44 -52 -52 -8 -40 28 C -30 56 -2 60 14 40 C 24 26 16 10 18 -6 C 19 -20 26 -34 12 -46 C 4 -52 -2 -50 -10 -50 Z"
            fill={`url(#${idPrefix}-kidney)`}
            stroke={kidneyOutline}
            strokeWidth="3.5"
          />
          <ellipse
            cx="-16"
            cy="-20"
            rx="9"
            ry="18"
            transform="rotate(-18 -16 -20)"
            fill="#FFFFFF"
            opacity="0.28"
          />
          {isSoda && rx > 0.12 && (
            <g opacity={rx}>
              <path
                d="M -28 -12 Q -18 2 -24 18"
                fill="none"
                stroke="#FCA5A5"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.65"
              />
              <circle cx="-24" cy="-18" r="5.5" fill="#A3E635" opacity="0.88" />
              <circle cx="-12" cy="30" r="5" fill="#BEF264" opacity="0.82" />
            </g>
          )}
        </g>

        {/* Floating spiky germs around infected Soda kidneys */}
        {isSoda && rx > 0.15 && (
          <>
            <GermIcon x={126} y={626} r={10} phase={time * 2.2} opacity={rx} />
            <GermIcon x={374} y={622} r={9.5} phase={time * 2.0 + 1.4} opacity={rx} />
            <GermIcon x={140} y={718} r={8} phase={time * 2.5 + 2.3} opacity={rx * 0.9} />
            <GermIcon x={360} y={720} r={8.5} phase={time * 2.1 + 0.8} opacity={rx * 0.9} />
          </>
        )}

        {/* Twinkling sparkles around clean Water kidneys */}
        {!isSoda && rx > 0.15 && (
          <>
            <Sparkle x={128} y={616} size={18} phase={time * 2.0} opacity={rx} />
            <Sparkle x={372} y={614} size={17} phase={time * 2.2 + 1.3} opacity={rx} />
            <Sparkle x={146} y={716} size={13} phase={time * 2.4 + 2.1} opacity={rx} />
            <Sparkle x={356} y={718} size={13} phase={time * 1.9 + 0.7} opacity={rx} />
          </>
        )}
      </g>

      {/* === HEAD & EXPRESSIVE MODERN 2D FACE (subtle tilt back while sipping) === */}
      <g transform={`rotate(${headTiltDeg}, 250, 240)`}>
        {/* Ears */}
        <ellipse cx="182" cy="162" rx="13" ry="18" fill={`url(#${idPrefix}-skin)`} stroke="#0F172A" strokeWidth="3.5" />
        <ellipse cx="318" cy="162" rx="13" ry="18" fill={`url(#${idPrefix}-skin)`} stroke="#0F172A" strokeWidth="3.5" />

        {/* Face shape */}
        <path
          d="M 188 134 C 188 86 312 86 312 134 C 312 198 286 238 250 238 C 214 238 188 198 188 134 Z"
          fill={`url(#${idPrefix}-skin)`}
          stroke="#0F172A"
          strokeWidth="4"
        />

        {/* Hair (clean modern short cut) */}
        <path
          d="M 183 142 C 176 92 204 58 254 58 C 298 58 326 88 317 142 C 312 114 300 96 276 94 C 244 92 214 102 194 118 Z"
          fill={`url(#${idPrefix}-hair)`}
          stroke="#0F172A"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Subtle hair highlight */}
        <path
          d="M 218 76 Q 256 64 290 80"
          fill="none"
          stroke="#64748B"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.35"
        />

        {/* Eyebrows (furrow angrily/wince on Soda, relaxed lifted on Water) */}
        {isSoda ? (
          <>
            <path
              d={`M 208 ${lerp(140, 144, rx)} L 236 ${lerp(138, 150, rx)}`}
              stroke="#1E1B18"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d={`M 292 ${lerp(140, 144, rx)} L 264 ${lerp(138, 150, rx)}`}
              stroke="#1E1B18"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <path
              d={`M 208 ${lerp(140, 136, rx)} Q 222 ${lerp(135, 130, rx)} 236 ${lerp(139, 136, rx)}`}
              fill="none"
              stroke="#1E1B18"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <path
              d={`M 292 ${lerp(140, 136, rx)} Q 278 ${lerp(135, 130, rx)} 264 ${lerp(139, 136, rx)}`}
              fill="none"
              stroke="#1E1B18"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
          </>
        )}

        {/* Eyes (blink + wince squint on Soda) */}
        {isSoda && rx > 0.55 ? (
          <>
            <path d="M 212 162 L 224 156 L 234 164" fill="none" stroke="#1E1B18" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 288 162 L 276 156 L 266 164" fill="none" stroke="#1E1B18" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        ) : isBlinking ? (
          <>
            <line x1="212" y1="160" x2="234" y2="160" stroke="#1E1B18" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="266" y1="160" x2="288" y2="160" stroke="#1E1B18" strokeWidth="4.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="223" cy="159" rx="7.5" ry="8.5" fill="#1E1B18" />
            <circle cx="226" cy="155.5" r="2.6" fill="#FFFFFF" />
            <ellipse cx="277" cy="159" rx="7.5" ry="8.5" fill="#1E1B18" />
            <circle cx="280" cy="155.5" r="2.6" fill="#FFFFFF" />
          </>
        )}

        {/* Nose */}
        <path
          d="M 250 158 L 246 184 Q 252 188 258 183"
          fill="none"
          stroke="#A1623F"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Mouth ("O" sip shape while drinking, else wince on Soda / warm smile on Water) */}
        {isSipping ? (
          <ellipse
            cx="250"
            cy="208"
            rx="10"
            ry="7.5"
            fill="#7C2D12"
            stroke="#450A0A"
            strokeWidth="2.5"
          />
        ) : isSoda ? (
          <path
            d={`M 230 ${lerp(208, 214, rx)} Q 250 ${lerp(206, 198, rx)} 270 ${lerp(208, 214, rx)}`}
            fill="none"
            stroke="#7C2D12"
            strokeWidth="5"
            strokeLinecap="round"
          />
        ) : (
          <path
            d={`M 230 ${lerp(206, 204, rx)} Q 250 ${lerp(212, 224, rx)} 270 ${lerp(206, 204, rx)}`}
            fill="none"
            stroke="#7C2D12"
            strokeWidth="5"
            strokeLinecap="round"
          />
        )}

        {/* Visible throat swallow pulse ring moving down neck during sip */}
        {isSipping && (
          <ellipse
            cx="250"
            cy={236 + ((time * 1.9) % 1) * 32}
            rx="15"
            ry="6"
            fill={isSoda ? '#FBBF24' : '#7DD3FC'}
            opacity={(1 - ((time * 1.9) % 1)) * 0.55}
          />
        )}

        {/* Subtle sweat drop on Soda man when hurting */}
        {isSoda && rx > 0.35 && (
          <path
            d={`M 304 ${124 + Math.sin(time * 2.5) * 4} Q 296 ${139 + Math.sin(time * 2.5) * 4} 304 ${146 + Math.sin(time * 2.5) * 4} Q 312 ${139 + Math.sin(time * 2.5) * 4} 304 ${124 + Math.sin(time * 2.5) * 4} Z`}
            fill="#38BDF8"
            stroke="#0F172A"
            strokeWidth="2.5"
            opacity={rx}
          />
        )}
      </g>

      {/* === ARTICULATED RIGHT ARM HOLDING SODA CAN / WATER GLASS DIRECTLY AT MOUTH === */}
      <g>
        {/* Sleeve */}
        <path
          d="M 168 276 C 138 282 110 302 102 358 L 156 378 L 178 316 Z"
          fill={shirtFill}
          stroke="#0F172A"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Upper arm down to elbow */}
        <path
          d="M 134 334 L 106 436 C 102 454 128 462 138 442 L 164 342 Z"
          fill={`url(#${idPrefix}-skin)`}
          stroke="#0F172A"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Smooth Forearm directly connecting elbow (120, 434) -> hand (handX, handY) */}
        <path
          d={`M ${120 + nx} ${434 + ny} L ${handX + nx * 0.72} ${handY + ny * 0.72} L ${handX - nx * 0.72} ${handY - ny * 0.72} L ${120 - nx} ${434 - ny} Z`}
          fill={`url(#${idPrefix}-skin)`}
          stroke="#0F172A"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <circle cx="120" cy="434" r="18" fill={`url(#${idPrefix}-skin)`} />

        {/* Visible liquid stream from rim into mouth during peak sip */}
        {lift > 0.72 && (
          <path
            d={`M 244 202 Q 248 206 251 212`}
            fill="none"
            stroke={isSoda ? '#D97706' : '#7DD3FC'}
            strokeWidth="7"
            strokeLinecap="round"
            opacity="0.92"
          />
        )}

        {/* Held Drink (Red Soda Can OR Clear Water Glass) — rim kisses lips (250, 204) at lift=1 */}
        <g transform={`translate(${handX}, ${handY}) rotate(${drinkTilt})`}>
          {isSoda ? (
            <g>
              <rect
                x="-26"
                y="-44"
                width="52"
                height="88"
                rx="10"
                fill={`url(#${idPrefix}-can)`}
                stroke="#0F172A"
                strokeWidth="4"
              />
              <rect x="-22" y="-48" width="44" height="9" rx="4" fill="#CBD5E1" stroke="#0F172A" strokeWidth="3" />
              <rect x="-22" y="39" width="44" height="8" rx="3" fill="#94A3B8" stroke="#0F172A" strokeWidth="3" />
              <path
                d="M -25 -12 Q 0 -22 25 -12 L 25 14 Q 0 24 -25 14 Z"
                fill="#FFFFFF"
                opacity="0.92"
              />
              <text
                x="0"
                y="6"
                textAnchor="middle"
                fontFamily="system-ui, sans-serif"
                fontSize="14"
                fontWeight="900"
                fill="#BE123C"
              >
                SODA
              </text>
              {/* Small visible fizz drop at open can rim during sip */}
              {lift > 0.65 && (
                <circle cx="0" cy="-50" r={4 + Math.sin(time * 9) * 1.2} fill="#FDE68A" opacity="0.9" />
              )}
            </g>
          ) : (
            <g>
              <polygon
                points="-26,-42 26,-42 20,44 -20,44"
                fill={`url(#${idPrefix}-glass)`}
                stroke="#0F172A"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              {/* Water inside glass visibly lowers as he drinks */}
              <polygon
                points={`${lerp(-20, -25, glassFill)},${lerp(40, -34, glassFill)} ${lerp(20, 25, glassFill)},${lerp(40, -34, glassFill)} 17,40 -17,40`}
                fill="#38BDF8"
                opacity="0.9"
              />
              {/* Bright water meniscus rim */}
              <line
                x1={lerp(-19, -24, glassFill)}
                y1={lerp(40, -34, glassFill)}
                x2={lerp(19, 24, glassFill)}
                y2={lerp(40, -34, glassFill)}
                stroke="#E0F2FE"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <line
                x1="-14"
                y1="-28"
                x2="-10"
                y2="30"
                stroke="#FFFFFF"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.65"
              />
            </g>
          )}
        </g>

        {/* Hand/fingers gripping the side of the glass/can */}
        <ellipse
          cx={handX - 8}
          cy={handY + 6}
          rx="18"
          ry="14"
          fill={skinLight}
          stroke="#0F172A"
          strokeWidth="3.5"
        />
      </g>
    </svg>
  );
};
