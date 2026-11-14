import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computePageScrollProgress,
  computeParallaxOffset,
  computeScrollProgress,
  computeTransitionState,
  mapProgressToVideoTime,
  stepDampedProgress,
} from './scrollSync';

test('computeScrollProgress clamps between 0 and 1', () => {
  assert.equal(computeScrollProgress(200, 3200, 900), 0);
  assert.equal(computeScrollProgress(0, 3200, 900), 0);
  assert.ok(Math.abs(computeScrollProgress(-1150, 3200, 900) - 0.5) < 0.001);
  assert.equal(computeScrollProgress(-2300, 3200, 900), 1);
  assert.equal(computeScrollProgress(-5000, 3200, 900), 1);
});

test('computePageScrollProgress computes full-page scroll depth cleanly', () => {
  assert.equal(computePageScrollProgress(0, 5000, 900), 0);
  assert.equal(computePageScrollProgress(2050, 5000, 900), 0.5);
  assert.equal(computePageScrollProgress(4100, 5000, 900), 1);
  assert.equal(computePageScrollProgress(6000, 5000, 900), 1);
  assert.equal(computePageScrollProgress(100, 800, 900), 0);
});

test('computeParallaxOffset centers at 0 and clamps cleanly across scroll range', () => {
  // Element perfectly centered in 900px viewport (top=250, height=400 -> center=450)
  assert.equal(computeParallaxOffset(250, 400, 900, 28), 0);

  // Entering from below viewport -> negative offset
  const entering = computeParallaxOffset(900, 400, 900, 28);
  assert.ok(entering < 0 && entering >= -28);

  // Exiting top of viewport -> positive offset
  const exiting = computeParallaxOffset(-400, 400, 900, 28);
  assert.ok(exiting > 0 && exiting <= 28);
});

test('mapProgressToVideoTime progresses forward and reverses proportionally', () => {
  const duration = 10;
  assert.equal(mapProgressToVideoTime(0, duration), 0);

  const t1 = mapProgressToVideoTime(0.2, duration);
  const t2 = mapProgressToVideoTime(0.5, duration);
  const t3 = mapProgressToVideoTime(0.82, duration);
  const t4 = mapProgressToVideoTime(1, duration);

  assert.ok(t1 > 0 && t2 > t1);
  assert.equal(t3, 10);
  assert.equal(t4, 10);

  // Reversing back down returns exact lower timestamp
  assert.equal(mapProgressToVideoTime(0.2, duration), t1);
});

test('computeTransitionState fades video out and reveals CAR EMPIRE logo smoothly', () => {
  const start = computeTransitionState(0);
  assert.equal(start.videoOpacity, 1);
  assert.equal(start.revealOpacity, 0);
  assert.equal(start.scrollCueOpacity, 1);

  const midVideo = computeTransitionState(0.5);
  assert.equal(midVideo.videoOpacity, 1);
  assert.equal(midVideo.revealOpacity, 0);
  assert.equal(midVideo.scrollCueOpacity, 0);

  const end = computeTransitionState(1);
  assert.equal(end.videoOpacity, 0);
  assert.equal(end.revealOpacity, 1);
  assert.equal(end.revealScale, 1);
});

test('stepDampedProgress moves smoothly toward target in both directions', () => {
  const forward = stepDampedProgress(0.2, 0.8, 0.016);
  assert.ok(forward > 0.2 && forward < 0.8);

  const reverse = stepDampedProgress(0.8, 0.2, 0.016);
  assert.ok(reverse < 0.8 && reverse > 0.2);

  const snapped = stepDampedProgress(0.4998, 0.5, 0.016);
  assert.equal(snapped, 0.5);
});
