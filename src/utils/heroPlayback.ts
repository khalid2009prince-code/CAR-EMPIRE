/**
 * Pure hero opening video playback & transition state helpers.
 */

export type HeroPhase = 'playing' | 'blocked' | 'revealed';

export const REVEAL_LEAD_SECONDS = 0.75;

/**
 * Determines the initial hero phase based on motion preferences.
 */
export function computeHeroInitialPhase(prefersReducedMotion: boolean): HeroPhase {
  return prefersReducedMotion ? 'revealed' : 'playing';
}

/**
 * Determines whether the opening video should begin its smooth cross-dissolve
 * into the CAR EMPIRE brand reveal so there is no sudden jump or blank end frame.
 */
export function shouldBeginRevealTransition(
  currentTime: number,
  duration: number,
  ended: boolean,
  leadSeconds: number = REVEAL_LEAD_SECONDS
): boolean {
  if (ended) return true;
  if (!Number.isFinite(duration) || duration <= 0) return false;
  if (!Number.isFinite(currentTime) || currentTime < 0) return false;
  const threshold = Math.max(duration - leadSeconds, duration * 0.85);
  return currentTime >= threshold;
}

/**
 * Determines whether playback should automatically resume when the browser tab
 * returns to the foreground after an interruption or tab switch.
 */
export function canResumeOnVisibilityReturn(
  phase: HeroPhase,
  isPaused: boolean,
  isEnded: boolean
): boolean {
  return phase === 'playing' && isPaused && !isEnded;
}
