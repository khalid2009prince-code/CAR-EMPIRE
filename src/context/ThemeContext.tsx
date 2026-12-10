import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  THEME_STORAGE_KEY,
  getThemeColorHex,
  resolveStoredTheme,
  toggleThemeMode,
  type ThemeMode,
} from '../utils/theme';

interface ThemeContextValue {
  theme: ThemeMode;
  isDark: boolean;
  setTheme: (next: ThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    return resolveStoredTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return 'dark';
  }
}

function applyThemeToDocument(theme: ThemeMode, animate: boolean) {
  const root = document.documentElement;

  if (animate) {
    root.classList.add('theme-switching');
  }

  root.classList.toggle('dark', theme === 'dark');
  root.dataset.theme = theme;
  root.style.colorScheme = theme;

  const themeColor = getThemeColorHex(theme);
  let metaThemeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (!metaThemeColor) {
    metaThemeColor = document.createElement('meta');
    metaThemeColor.name = 'theme-color';
    document.head.appendChild(metaThemeColor);
  }
  metaThemeColor.content = themeColor;

  const appleStatusBar = document.querySelector<HTMLMetaElement>(
    'meta[name="apple-mobile-web-app-status-bar-style"]'
  );
  if (appleStatusBar) {
    appleStatusBar.content = theme === 'dark' ? 'black-translucent' : 'default';
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(readInitialTheme);
  const transitionTimerRef = useRef<number | null>(null);

  const scheduleTransitionCleanup = useCallback(() => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
    }
    transitionTimerRef.current = window.setTimeout(() => {
      document.documentElement.classList.remove('theme-switching');
      transitionTimerRef.current = null;
    }, 320);
  }, []);

  useEffect(() => {
    applyThemeToDocument(theme, false);
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, [theme]);

  const setTheme = useCallback(
    (next: ThemeMode) => {
      applyThemeToDocument(next, true);
      scheduleTransitionCleanup();
      setThemeState(next);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors in restricted private browsing modes
      }
    },
    [scheduleTransitionCleanup]
  );

  const toggleTheme = useCallback(() => {
    setTheme(toggleThemeMode(theme));
  }, [theme, setTheme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark: theme === 'dark',
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
