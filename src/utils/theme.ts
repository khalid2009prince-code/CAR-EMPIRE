export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'car-empire-theme';

export const LIGHT_THEME_COLOR = '#F8F6F1';
export const DARK_THEME_COLOR = '#050506';

/**
 * Resolves the initial theme from a stored preference value.
 * Dark Mode is always the default unless the user explicitly saved "light".
 * Never falls back to system theme preferences.
 */
export function resolveStoredTheme(rawValue: string | null | undefined): ThemeMode {
  if (rawValue === 'light') {
    return 'light';
  }
  return 'dark';
}

/**
 * Toggles between light and dark themes.
 */
export function toggleThemeMode(current: ThemeMode): ThemeMode {
  return current === 'light' ? 'dark' : 'light';
}

/**
 * Returns the browser chrome theme-color hex for Safari/iOS/Android status bars.
 */
export function getThemeColorHex(mode: ThemeMode): string {
  return mode === 'dark' ? DARK_THEME_COLOR : LIGHT_THEME_COLOR;
}
