import React from 'react';
import { ConfigProvider, theme as antdThemePreset } from 'antd';
import { antdTheme } from '../styles/antd-theme';

const STORAGE_KEY = 'meils-color-mode';

export type ColorMode = 'light' | 'dark';

type ColorModeContextValue = {
  colorMode: ColorMode;
  setColorMode: (mode: ColorMode) => void;
  toggleColorMode: () => void;
};

const ColorModeContext = React.createContext<ColorModeContextValue | null>(null);

function readInitialMode(): ColorMode {
  if (typeof window === 'undefined') {
    return 'dark';
  }
  const stored = window.localStorage.getItem(STORAGE_KEY) as ColorMode | null;
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ColorModeProvider({ children }: { children: React.ReactNode }) {
  const [colorMode, setColorModeState] = React.useState<ColorMode>(() => {
    const mode = readInitialMode();
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-color-mode', mode);
    }
    return mode;
  });

  const setColorMode = React.useCallback((mode: ColorMode) => {
    setColorModeState(mode);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, mode);
      document.documentElement.setAttribute('data-color-mode', mode);
    }
  }, []);

  React.useEffect(() => {
    document.documentElement.setAttribute('data-color-mode', colorMode);
  }, [colorMode]);

  const toggleColorMode = React.useCallback(() => {
    setColorMode(colorMode === 'dark' ? 'light' : 'dark');
  }, [colorMode, setColorMode]);

  const value = React.useMemo(
    () => ({ colorMode, setColorMode, toggleColorMode }),
    [colorMode, setColorMode, toggleColorMode]
  );

  return (
    <ColorModeContext.Provider value={value}>
      <ConfigProvider
        theme={{
          algorithm:
            colorMode === 'dark' ? antdThemePreset.darkAlgorithm : antdThemePreset.defaultAlgorithm,
          ...antdTheme
        }}
      >
        {children}
      </ConfigProvider>
    </ColorModeContext.Provider>
  );
}

export function useColorMode(): ColorModeContextValue {
  const ctx = React.useContext(ColorModeContext);
  if (ctx === null) {
    throw new Error('useColorMode must be used within ColorModeProvider');
  }
  return ctx;
}
