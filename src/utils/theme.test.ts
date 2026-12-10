import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DARK_THEME_COLOR,
  LIGHT_THEME_COLOR,
  getThemeColorHex,
  resolveStoredTheme,
  toggleThemeMode,
} from './theme';

test('resolveStoredTheme defaults to dark for first-time visits and invalid values', () => {
  assert.equal(resolveStoredTheme(null), 'dark');
  assert.equal(resolveStoredTheme(undefined), 'dark');
  assert.equal(resolveStoredTheme(''), 'dark');
  assert.equal(resolveStoredTheme('system'), 'dark');
  assert.equal(resolveStoredTheme('dark'), 'dark');
});

test('resolveStoredTheme restores light only when explicitly saved', () => {
  assert.equal(resolveStoredTheme('light'), 'light');
});

test('toggleThemeMode switches cleanly between light and dark', () => {
  assert.equal(toggleThemeMode('light'), 'dark');
  assert.equal(toggleThemeMode('dark'), 'light');
});

test('getThemeColorHex matches browser chrome theme colors', () => {
  assert.equal(getThemeColorHex('light'), LIGHT_THEME_COLOR);
  assert.equal(getThemeColorHex('dark'), DARK_THEME_COLOR);
});
