// Theme Constants
export const COLORS = {
  // Dark Green Theme
  primary: '#1a4d2e',
  primaryDark: '#0f3121',
  primaryLight: '#2d6a4f',
  accent: '#52b788',
  
  // Light Mode
  light: {
    background: '#f8f9fa',
    cardBackground: '#ffffff',
    text: '#212529',
    textSecondary: '#6c757d',
    border: '#dee2e6',
    shadow: '#000000',
  },
  
  // Dark Mode
  dark: {
    background: '#121212',
    cardBackground: '#1e1e1e',
    text: '#ffffff',
    textSecondary: '#b0b0b0',
    border: '#2c2c2c',
    shadow: '#000000',
  },
  
  // Status Colors
  success: '#52b788',
  warning: '#ffc107',
  error: '#dc3545',
  info: '#0dcaf0',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  round: 999,
};

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

export const FONT_WEIGHTS = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

export const SHADOWS = {
  small: {
    shadowColor: COLORS.dark.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: COLORS.dark.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: COLORS.dark.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const ANIMATION_DURATION = {
  fast: 200,
  normal: 300,
  slow: 500,
};

export const TABLE_CONFIG = {
  minNumber: 1,
  maxNumber: 100,
  tableRange: 10,
};
