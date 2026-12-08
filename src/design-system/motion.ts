import type { SpringConfig } from "remotion";

/**
 * Curated spring physics presets for consistent, studio-grade motion.
 * Never use CSS transitions or animations in Remotion; always drive motion from `useCurrentFrame()`.
 */
export const MOTION_SPRINGS = {
  /** Snappy UI elements, badges, buttons */
  snappy: { damping: 18, stiffness: 220, mass: 0.7 } satisfies Partial<SpringConfig>,
  /** Smooth editorial text & cards */
  smooth: { damping: 24, stiffness: 120, mass: 0.9 } satisfies Partial<SpringConfig>,
  /** Heavy cinematic titles */
  cinematic: { damping: 28, stiffness: 80, mass: 1.2 } satisfies Partial<SpringConfig>,
  /** Playful pop for callouts / counters */
  pop: { damping: 12, stiffness: 240, mass: 0.6 } satisfies Partial<SpringConfig>,
} as const;

/**
 * Safe area insets (in px at 1080p) to keep text clear of platform UI overlays.
 */
export const SAFE_AREAS = {
  vertical: { top: 220, bottom: 320, left: 72, right: 140 },
  landscape: { top: 72, bottom: 96, left: 96, right: 96 },
} as const;

export const TRANSITION_FRAMES = 15;
