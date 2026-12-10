import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canResumeOnVisibilityReturn,
  computeHeroInitialPhase,
  shouldBeginRevealTransition,
} from './heroPlayback';

test('computeHeroInitialPhase respects reduced motion preference', () => {
  assert.equal(computeHeroInitialPhase(false), 'playing');
  assert.equal(computeHeroInitialPhase(true), 'revealed');
});

test('shouldBeginRevealTransition triggers smoothly right before video end or on ended', () => {
  assert.equal(shouldBeginRevealTransition(0, 10, false), false);
  assert.equal(shouldBeginRevealTransition(5, 10, false), false);
  assert.equal(shouldBeginRevealTransition(9.2, 10, false), false);
  assert.equal(shouldBeginRevealTransition(9.3, 10, false), true);
  assert.equal(shouldBeginRevealTransition(10, 10, true), true);
  assert.equal(shouldBeginRevealTransition(0, 0, false), false);
  assert.equal(shouldBeginRevealTransition(0, 0, true), true);
});

test('canResumeOnVisibilityReturn resumes only paused active opening playback', () => {
  assert.equal(canResumeOnVisibilityReturn('playing', true, false), true);
  assert.equal(canResumeOnVisibilityReturn('playing', false, false), false);
  assert.equal(canResumeOnVisibilityReturn('playing', true, true), false);
  assert.equal(canResumeOnVisibilityReturn('blocked', true, false), false);
  assert.equal(canResumeOnVisibilityReturn('revealed', true, false), false);
});
