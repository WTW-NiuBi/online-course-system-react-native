import type { Theme } from '@react-navigation/native';

export interface Palette {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  card: string;
  text: string;
  mutedText: string;
  border: string;
  success: string;
  warning: string;
  danger: string;
}

export interface TypographyScale {
  h1: number;
  h2: number;
  h3: number;
  body: number;
  caption: number;
}

export interface SpacingScale {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
}

export interface AppTheme {
  colors: Palette;
  typography: TypographyScale;
  spacing: SpacingScale;
  navigation: Theme;
}

