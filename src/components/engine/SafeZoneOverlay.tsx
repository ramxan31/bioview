import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FB_SAFE_ZONE} from '../../types/reel';

interface SafeZoneOverlayProps {
  visible?: boolean;
}

/**
 * Dev-only visual guide showing the regions covered by Facebook Reels UI chrome.
 * Always keep visible={false} when rendering final MP4s.
 */
export const SafeZoneOverlay: React.FC<SafeZoneOverlayProps> = ({
  visible = false,
}) => {
  if (!visible) return null;

  return (
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: 999}}>
      {/* Top unsafe bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: FB_SAFE_ZONE.top,
          backgroundColor: 'rgba(244, 63, 94, 0.22)',
          borderBottom: '3px dashed rgba(244, 63, 94, 0.9)',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          paddingBottom: 12,
          color: '#FECDD3',
          fontSize: 28,
          fontWeight: 800,
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        FB TOP UI UNSAFE ({FB_SAFE_ZONE.top}px)
      </div>

      {/* Bottom unsafe bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: FB_SAFE_ZONE.bottom,
          backgroundColor: 'rgba(244, 63, 94, 0.22)',
          borderTop: '3px dashed rgba(244, 63, 94, 0.9)',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          paddingTop: 12,
          color: '#FECDD3',
          fontSize: 28,
          fontWeight: 800,
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        FB CAPTION / AUDIO UNSAFE ({FB_SAFE_ZONE.bottom}px)
      </div>

      {/* Right unsafe rail */}
      <div
        style={{
          position: 'absolute',
          top: FB_SAFE_ZONE.top,
          bottom: FB_SAFE_ZONE.bottom,
          right: 0,
          width: FB_SAFE_ZONE.right,
          backgroundColor: 'rgba(251, 191, 36, 0.18)',
          borderLeft: '3px dashed rgba(251, 191, 36, 0.85)',
        }}
      />
    </AbsoluteFill>
  );
};
