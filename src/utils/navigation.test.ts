import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveActiveSectionId } from './navigation';

test('resolveActiveSectionId picks the furthest section past header offset', () => {
  const sections = [
    { id: 'home', top: -850 },
    { id: 'services', top: -120 },
    { id: 'brands', top: 540 },
    { id: 'about', top: 1320 },
    { id: 'contact', top: 2100 },
  ];

  assert.equal(resolveActiveSectionId(sections, 140), 'services');
  assert.equal(resolveActiveSectionId([{ id: 'home', top: 0 }, { id: 'services', top: 900 }], 140), 'home');
  assert.equal(resolveActiveSectionId([], 140), 'home');
});
