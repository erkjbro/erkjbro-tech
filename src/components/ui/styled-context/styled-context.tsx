import {
  createContext,
  type FC,
  type ReactNode,
  useCallback,
  useEffect,
  useState,
} from 'react';
import { ThemeProvider } from 'styled-components';

import { THEMES } from './constants';

enum ThemeOptions {
  Light = 'light',
  Dark = 'dark',
}

interface StyledContextProps {
  activeTheme: ThemeOptions;
  ThemeOptions: typeof ThemeOptions;
  updateActiveTheme: (newTheme: ThemeOptions) => void;
}

const StyledContext = createContext<StyledContextProps>({
  activeTheme: ThemeOptions.Light,
  ThemeOptions,
  updateActiveTheme: () => {
    /* do nothing */
  },
});

interface StyledProviderProps {
  children: ReactNode;
}

const DARK_THEME_QUERY = '(prefers-color-scheme: dark)';

const StyledProvider: FC<StyledProviderProps> = ({ children }) => {
  // Read the system preference up front so dark-mode users don't see a light flash.
  const [activeTheme, setActiveTheme] = useState<ThemeOptions>(() =>
    window.matchMedia(DARK_THEME_QUERY).matches
      ? ThemeOptions.Dark
      : ThemeOptions.Light,
  );

  const updateActiveTheme = useCallback((newTheme: ThemeOptions) => {
    setActiveTheme(newTheme);
  }, []);

  useEffect(() => {
    const darkThemeMq: MediaQueryList = window.matchMedia(DARK_THEME_QUERY);

    const mqListener = (e: MediaQueryListEvent): void => {
      console.log('System theme preference changed: ', e);
      updateActiveTheme(e.matches ? ThemeOptions.Dark : ThemeOptions.Light);
    };

    darkThemeMq.addEventListener('change', mqListener);

    return () => darkThemeMq.removeEventListener('change', mqListener);
  }, [updateActiveTheme]);

  const value = {
    activeTheme,
    ThemeOptions,
    updateActiveTheme,
  };

  return (
    <StyledContext.Provider value={value}>
      <ThemeProvider theme={THEMES[activeTheme]}>{children}</ThemeProvider>
    </StyledContext.Provider>
  );
};

export { StyledContext, StyledProvider };
