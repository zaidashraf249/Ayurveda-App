import { lightColors, darkColors } from './colors';
import { spacing } from './spacing';
import { radius } from './radius';
import { typography } from './typography';
import { shadows } from './shadows';
import { elevation } from './elevation';
import { animation } from './animation';

export const lightTheme = {
  colors: lightColors,
  spacing,
  radius,
  typography,
  shadows,
  elevation,
  animation,
  isDark: false,
};

export const darkTheme = {
  colors: darkColors,
  spacing,
  radius,
  typography,
  shadows,
  elevation,
  animation,
  isDark: true,
};

export type Theme = typeof lightTheme;
