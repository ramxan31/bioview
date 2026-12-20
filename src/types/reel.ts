export const FB_REEL_WIDTH = 1080;
export const FB_REEL_HEIGHT = 1920;
export const FB_REEL_FPS = 30;

/**
 * Facebook Reels UI safe margins (px at 1080x1920):
 * - Top ~14%: status bar / Reels header
 * - Bottom ~23%: caption, page name, audio bar
 * - Right ~12%: like, comment, share, menu rail
 */
export const FB_SAFE_ZONE = {
  top: 260,
  bottom: 440,
  left: 48,
  right: 130,
} as const;

export const BIOVIEW_THEME = {
  bgDark: '#0B1220',
  bgMid: '#111D33',
  badBg: '#231018',
  goodBg: '#0B2420',
  badAccent: '#F43F5E',
  badDark: '#7F1D1D',
  goodAccent: '#10B981',
  goodBright: '#34D399',
  waterBlue: '#38BDF8',
  sodaBrown: '#5C2B18',
  gold: '#FBBF24',
  white: '#F8FAFC',
  muted: '#94A3B8',
  outline: '#0F172A',
} as const;

export type OrganMood =
  | 'happy'
  | 'neutral'
  | 'struggling'
  | 'clogged'
  | 'sparkling';

export interface SfxCue {
  id: string;
  file: string;
  startSec: number;
  volume?: number;
}
