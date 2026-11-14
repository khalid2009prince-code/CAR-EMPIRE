/**
 * Pure scroll-to-video synchronization utilities for the hero scroll stage.
 */

export const VIDEO_PHASE_END = 0.82;
export const REVEAL_PHASE_START = 0.78;
export const REVEAL_PHASE_END = 0.94;

export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min;
  return Math.min(Math.max(value, min), max);
}

/**
 * Computes normalized scroll progress (0..1) inside a sticky scroll container.
 */
export function computeScrollProgress(
  containerTop: number,
  containerHeight: number,
  viewportHeight: number
): number {
  const scrollableDistance = Math.max(containerHeight - viewportHeight, 1);
  const scrolledIntoSection = -containerTop;
  return clamp(scrolledIntoSection / scrollableDistance, 0, 1);
}

/**
 * Computes normalized full-document vertical scroll depth (0..1).
 */
export function computePageScrollProgress(
  scrollY: number,
  scrollHeight: number,
  viewportHeight: number
): number {
  const maxScroll = scrollHeight - viewportHeight;
  if (maxScroll <= 0 || !Number.isFinite(maxScroll)) return 0;
  return clamp(scrollY / maxScroll, 0, 1);
}

/**
 * Computes subtle vertical parallax translation (in px) for a background layer
 * based on the element's position relative to the viewport center.
 */
export function computeParallaxOffset(
  elementTop: number,
  elementHeight: number,
  viewportHeight: number,
  maxShiftPx: number = 28
): number {
  if (viewportHeight <= 0 || elementHeight <= 0) return 0;
  const viewportCenter = viewportHeight / 2;
  const elementCenter = elementTop + elementHeight / 2;
  const travelRange = Math.max((viewportHeight + elementHeight) / 2, 1);
  const normalized = clamp((viewportCenter - elementCenter) / travelRange, -1, 1);
  return Number((normalized * maxShiftPx).toFixed(2));
}

/**
 * Maps overall section progress (0..1) to target video playback timestamp (0..duration).
 * The video completes at VIDEO_PHASE_END so the final frame holds briefly before dissolving
 * into the CAR EMPIRE brand reveal.
 */
export function mapProgressToVideoTime(
  progress: number,
  duration: number,
  videoPhaseEnd: number = VIDEO_PHASE_END
): number {
  if (duration <= 0 || !Number.isFinite(duration)) return 0;
  const normalizedVideoProgress = clamp(progress / videoPhaseEnd, 0, 1);
  return clamp(normalizedVideoProgress * duration, 0, duration);
}

/**
 * Computes smooth cross-dissolve visual parameters between the final video frame
 * and the CAR EMPIRE brand reveal layer.
 */
export function computeTransitionState(progress: number): {
  videoOpacity: number;
  videoScale: number;
  revealOpacity: number;
  revealScale: number;
  scrollCueOpacity: number;
} {
  const p = clamp(progress, 0, 1);

  const dissolveT = clamp(
    (p - REVEAL_PHASE_START) / (REVEAL_PHASE_END - REVEAL_PHASE_START),
    0,
    1
  );

  // Smooth cubic ease-out
  const eased = 1 - Math.pow(1 - dissolveT, 3);

  const videoOpacity = clamp(1 - eased, 0, 1);
  const videoScale = 1 + eased * 0.035;

  const revealOpacity = clamp(eased, 0, 1);
  const revealScale = 0.96 + eased * 0.04;

  const scrollCueOpacity = clamp(1 - p / 0.035, 0, 1);

  return {
    videoOpacity,
    videoScale,
    revealOpacity,
    revealScale,
    scrollCueOpacity,
  };
}

/**
 * Frame-rate independent damping helper toward target progress.
 */
export function stepDampedProgress(
  current: number,
  target: number,
  deltaSeconds: number,
  smoothingSpeed: number = 14
): number {
  const diff = target - current;
  if (Math.abs(diff) < 0.0004) return target;
  const factor = 1 - Math.exp(-smoothingSpeed * clamp(deltaSeconds, 0.001, 0.1));
  return current + diff * factor;
}
