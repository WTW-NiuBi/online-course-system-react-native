import React, { createContext, type PropsWithChildren, useContext, useMemo } from 'react';
import { DarkTheme as NavigationDarkTheme, DefaultTheme as NavigationLightTheme } from '@react-navigation/native';
import type { AppTheme, Palette } from './types';

const lightPalette: Palette = {
  primary: '#3B82F6',
  secondary: '#6D28D9',
  background: '#F7F8FA',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  text: '#111827',
  mutedText: '#6B7280',
  border: '#E5E7EB',
  success: '#22C55E',
  warning: '#F59E0B',
  danger: '#EF4444',
};

const darkPalette: Palette = {
  primary: '#60A5FA',
  secondary: '#A78BFA',
  background: '#111827',
  surface: '#1F2937',
  card: '#1F2937',
  text: '#F9FAFB',
  mutedText: '#9CA3AF',
  border: '#374151',
  success: '#4ADE80',
  warning: '#FBBF24',
  danger: '#F87171',
};

const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

const typography = {
  h1: 32,
  h2: 24,
  h3: 20,
  body: 16,
  caption: 12,
};

const buildTheme = (palette: Palette, navigationBase: typeof NavigationLightTheme): AppTheme => ({
  colors: palette,
  spacing,
  typography,
  navigation: {
    ...navigationBase,
    colors: {
      ...navigationBase.colors,
      background: palette.background,
      card: palette.card,
      primary: palette.primary,
      text: palette.text,
      border: palette.border,
    },
  },
});

export const lightTheme = buildTheme(lightPalette, NavigationLightTheme);
export const darkTheme = buildTheme(darkPalette, NavigationDarkTheme);

const ThemeContext = createContext<AppTheme>(lightTheme);

interface ThemeProviderProps extends PropsWithChildren {
  scheme: 'light' | 'dark';
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ scheme, children }) => {
  const value = useMemo(() => (scheme === 'dark' ? darkTheme : lightTheme), [scheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => useContext(ThemeContext);

