import React, { createContext, useContext, ReactNode } from 'react';
import { AppTheme } from '@/types';
import { useAsyncStorage } from '@/hooks/useStorage';
import { THEMES, DEFAULT_THEME } from '@/constants/themes';

interface ThemeContextType {
  theme: AppTheme;
  setTheme: (themeId: string) => void;
  themes: AppTheme[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { value: currentThemeId, storeValue: setThemeId } = useAsyncStorage('theme', DEFAULT_THEME.id);
  
  const theme = THEMES.find(t => t.id === currentThemeId) || DEFAULT_THEME;

  const setTheme = (themeId: string) => {
    setThemeId(themeId);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: THEMES }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}