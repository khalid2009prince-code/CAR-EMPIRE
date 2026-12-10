export function clampComparisonPercent(value: number): number {
  if (!Number.isFinite(value)) return 50;
  return Math.max(0, Math.min(100, value));
}

export function computePointerPercent(
  clientX: number,
  containerLeft: number,
  containerWidth: number
): number {
  if (!Number.isFinite(containerWidth) || containerWidth <= 0) return 50;
  const raw = ((clientX - containerLeft) / containerWidth) * 100;
  return Math.round(clampComparisonPercent(raw) * 10) / 10;
}

export function stepComparisonByKey(
  currentPercent: number,
  key: string,
  step = 5
): number | null {
  const safeCurrent = clampComparisonPercent(currentPercent);
  switch (key) {
    case 'ArrowLeft':
    case 'ArrowDown':
      return clampComparisonPercent(safeCurrent - step);
    case 'ArrowRight':
    case 'ArrowUp':
      return clampComparisonPercent(safeCurrent + step);
    case 'PageDown':
      return clampComparisonPercent(safeCurrent - step * 3);
    case 'PageUp':
      return clampComparisonPercent(safeCurrent + step * 3);
    case 'Home':
      return 0;
    case 'End':
      return 100;
    default:
      return null;
  }
}

export function getLabelVisibility(percent: number): {
  showBefore: boolean;
  showAfter: boolean;
} {
  const safe = clampComparisonPercent(percent);
  return {
    showBefore: safe >= 16,
    showAfter: safe <= 84,
  };
}

export type SliderInteractionType = 'touch' | 'mouse' | 'keyboard';

export interface SliderSpringConfig {
  stiffness: number;
  damping: number;
  mass: number;
}

/**
 * Returns tactile spring parameters tuned per input modality while honoring reduced motion.
 */
export function getSliderSpringConfig(
  interaction: SliderInteractionType,
  prefersReducedMotion: boolean
): SliderSpringConfig {
  if (prefersReducedMotion) {
    return { stiffness: 1000, damping: 100, mass: 0.1 };
  }
  if (interaction === 'touch') {
    return { stiffness: 320, damping: 28, mass: 0.65 };
  }
  if (interaction === 'keyboard') {
    return { stiffness: 340, damping: 30, mass: 0.6 };
  }
  return { stiffness: 460, damping: 36, mass: 0.5 };
}

/**
 * Computes a gentle inertia-glided resting target percentage after a touch swipe release.
 * Slow releases remain exact; fast flicks coast smoothly within a bounded overshoot.
 */
export function computeMomentumTargetPercent(
  currentPercent: number,
  velocityPercentPerSec: number,
  momentumFactor = 0.085,
  maxOvershoot = 14
): number {
  const safeCurrent = clampComparisonPercent(currentPercent);
  if (!Number.isFinite(velocityPercentPerSec)) return safeCurrent;
  if (Math.abs(velocityPercentPerSec) < 18) return safeCurrent;

  const rawDelta = velocityPercentPerSec * momentumFactor;
  const clampedDelta = Math.max(-maxOvershoot, Math.min(maxOvershoot, rawDelta));
  return Math.round(clampComparisonPercent(safeCurrent + clampedDelta) * 10) / 10;
}
