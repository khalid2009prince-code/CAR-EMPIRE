import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampComparisonPercent,
  computeMomentumTargetPercent,
  computePointerPercent,
  getLabelVisibility,
  getSliderSpringConfig,
  stepComparisonByKey,
} from './beforeAfter';

test('clampComparisonPercent keeps values inside [0, 100] and handles non-finite input', () => {
  assert.equal(clampComparisonPercent(-15), 0);
  assert.equal(clampComparisonPercent(140), 100);
  assert.equal(clampComparisonPercent(42.5), 42.5);
  assert.equal(clampComparisonPercent(Number.NaN), 50);
});

test('computePointerPercent maps pointer clientX accurately across container bounds', () => {
  assert.equal(computePointerPercent(200, 100, 400), 25);
  assert.equal(computePointerPercent(300, 100, 400), 50);
  assert.equal(computePointerPercent(50, 100, 400), 0);
  assert.equal(computePointerPercent(600, 100, 400), 100);
  assert.equal(computePointerPercent(200, 100, 0), 50);
});

test('stepComparisonByKey supports arrow, page, home, and end keys', () => {
  assert.equal(stepComparisonByKey(50, 'ArrowLeft'), 45);
  assert.equal(stepComparisonByKey(50, 'ArrowRight'), 55);
  assert.equal(stepComparisonByKey(50, 'Home'), 0);
  assert.equal(stepComparisonByKey(50, 'End'), 100);
  assert.equal(stepComparisonByKey(50, 'PageUp'), 65);
  assert.equal(stepComparisonByKey(50, 'PageDown'), 35);
  assert.equal(stepComparisonByKey(50, 'Enter'), null);
});

test('getLabelVisibility hides edge labels cleanly when divider approaches boundaries', () => {
  assert.deepEqual(getLabelVisibility(50), { showBefore: true, showAfter: true });
  assert.deepEqual(getLabelVisibility(10), { showBefore: false, showAfter: true });
  assert.deepEqual(getLabelVisibility(90), { showBefore: true, showAfter: false });
});

test('getSliderSpringConfig returns distinct tactile springs and honors reduced motion', () => {
  const touchSpring = getSliderSpringConfig('touch', false);
  const mouseSpring = getSliderSpringConfig('mouse', false);
  const reducedSpring = getSliderSpringConfig('touch', true);

  assert.ok(touchSpring.stiffness < mouseSpring.stiffness);
  assert.ok(touchSpring.damping > 0 && touchSpring.mass > 0);
  assert.equal(reducedSpring.stiffness, 1000);
});

test('computeMomentumTargetPercent coasts on fast touch flicks and stays exact on slow releases', () => {
  assert.equal(computeMomentumTargetPercent(50, 10), 50);
  assert.equal(computeMomentumTargetPercent(50, -12), 50);
  assert.equal(computeMomentumTargetPercent(50, Number.NaN), 50);

  const rightCoast = computeMomentumTargetPercent(50, 100);
  assert.ok(rightCoast > 50 && rightCoast <= 64);

  const cappedCoast = computeMomentumTargetPercent(50, 1000);
  assert.equal(cappedCoast, 64);

  assert.equal(computeMomentumTargetPercent(95, 400), 100);
  assert.equal(computeMomentumTargetPercent(4, -400), 0);
});
