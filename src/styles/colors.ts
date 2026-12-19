/**
 * Centralized Color Palette for Portfolio
 * 
 * This file contains all colors used throughout the application
 * organized by semantic meaning and theme variants.
 */

export const colors = {
  // Base colors
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',

  // Primary Pink Palette
  pink: {
    25: '#FEF8FA',        // Very light pink transition color (rgb(254 248 250))
    50: '#FFF5F7',        // Light pink background
    100: '#FAE8ED',       // Lavender blush
    200: '#FDD5DF',       // Mimi pink
    300: '#F48AB6',       // Dark Miami accent text (light)
    400: '#F2589A',       // Dark Miami accent text
    500: '#F2589A',       // Dark Miami accent text
    600: '#B8727C',       // Strong dusty pink
    700: '#A6707B',       // Navigation text
    800: '#8B5A65',       // Main text pink (WCAG AA)
    900: '#6B4C57',       // Darkest pink
  },

  // Dark theme colors
  // Plum-tinted neutrals (Dark Miami)
  dark: {
    50: '#FDF6F9',
    100: '#FBEFF4',
    200: '#E6CBD8',
    300: '#D3B1C3',
    400: '#C19BB0',
    500: '#9A6F89',
    600: '#6B3561',
    700: '#552349',
    800: '#46193C',
    900: '#35122D',
    950: '#250A1F',
  },

  // Semantic colors
  background: {
    light: {
      primary: '#FFFFFF',
      secondary: '#FFF5F7',
      gradient: 'linear-gradient(180deg, rgb(254 245 245) 0%, rgb(254 240 240) 50%, rgb(254 235 235) 100%)',
      gradientEnd: 'rgb(254 235 235)', // End color of the main gradient for seamless transitions
      overlay: 'rgba(255, 255, 255, 0.5)',
      // Section-specific gradients - mostly white with very light pink brush at edges
      sections: {
        about: 'linear-gradient(180deg, rgb(255 255 255) 0%, rgb(254 250 252) 30%, #FEF8FA 100%)',
        skills: 'linear-gradient(180deg, rgb(254 248 250) 0%, rgb(254 252 253) 30%, rgb(254 252 253) 70%, rgb(255 255 255) 100%)',
        projects: 'linear-gradient(180deg, rgb(254 248 250) 0%, rgb(255 255 255) 15%, rgb(255 255 255) 85%, rgb(254 248 250) 100%)',
        experience: 'linear-gradient(180deg, rgb(254 248 250) 0%, rgb(254 252 253) 25%, rgb(254 252 253) 75%, rgb(254 248 250) 100%)',
        certifications: 'linear-gradient(180deg, rgb(255 255 255) 0%, rgb(255 255 255) 60%, rgb(254 252 253) 100%)',
      },
    },
    dark: {
      primary: '#35122D',
      secondary: '#46193C',
      gradient: '#35122D',
      gradientEnd: '#35122D',
      overlay: 'rgba(37, 10, 31, 0.8)',
      sections: {
        about: '#35122D',
        skills: '#35122D',
        projects: '#35122D',
        experience: '#35122D',
        certifications: '#250A1F',
      },
    },
  },

  // Text colors
  text: {
    light: {
      primary: '#1F2937',     // rgb(31, 41, 55)
      secondary: '#4B5563',   // rgb(75, 85, 99)
      tertiary: '#6B7280',    // rgb(107, 114, 128)
      accent: '#8B5A65',      // Pink text
      pink: '#BE185D',        // rgb(190, 24, 93)
    },
    dark: {
      primary: '#FBEFF4',
      secondary: '#E6CBD8',
      tertiary: '#C19BB0',
      accent: '#F2589A',
      pink: '#F2589A',
    },
  },

  // Interactive elements
  interactive: {
    light: {
      primary: 'rgba(234, 190, 195, 0.1)',
      hover: 'rgba(234, 190, 195, 0.2)',
      active: '#EABEC3',
      focus: 'rgba(234, 190, 195, 0.3)',
    },
    dark: {
      primary: 'rgba(255, 111, 168, 0.12)',
      hover: 'rgba(255, 111, 168, 0.2)',
      active: '#FF6FA8',
      focus: 'rgba(116, 227, 212, 0.35)',
    },
  },

  // Navigation specific
  navigation: {
    light: {
      background: 'rgba(255, 232, 239, 0.4)',
      backgroundScrolled: 'rgba(255, 232, 239, 0.6)',
      border: 'rgba(255, 194, 209, 0.15)',
      borderScrolled: 'rgba(255, 194, 209, 0.2)',
      shadow: 'rgba(255, 194, 209, 0.08)',
      shadowScrolled: 'rgba(255, 194, 209, 0.12)',
      mobile: 'rgba(254, 248, 250, 0.95)',
    },
    dark: {
      background: 'rgba(10, 15, 27, 0.4)',
      backgroundScrolled: 'rgba(10, 15, 27, 0.6)',
      border: 'rgba(234, 190, 195, 0.1)',
      borderScrolled: 'rgba(234, 190, 195, 0.15)',
      shadow: 'rgba(0, 0, 0, 0.2)',
      shadowScrolled: 'rgba(0, 0, 0, 0.3)',
      mobile: 'rgba(10, 15, 27, 0.95)',
    },
  },

  // Button variants
  button: {
    primary: {
      light: {
        background: '#EABEC3',
        text: '#FFFFFF',
        hover: '#D9A5AC',
        shadow: 'rgba(234, 190, 195, 0.3)',
      },
      dark: {
        background: '#EABEC3',
        text: '#0A0F1B',
        hover: '#FDD5DF',
        shadow: 'rgba(234, 190, 195, 0.4)',
      },
    },
    secondary: {
      light: {
        background: 'rgba(255, 255, 255, 0.8)',
        text: '#1F2937',
        border: '#EABEC3',
        hover: '#FAE8ED',
      },
      dark: {
        background: 'rgba(31, 41, 55, 0.9)',
        text: '#FFFFFF',
        border: '#374151',
        hover: 'rgba(234, 190, 195, 0.1)',
      },
    },
    outline: {
      light: {
        background: 'transparent',
        text: '#C88B95',
        border: '#EABEC3',
        hover: '#FAE8ED',
      },
      dark: {
        background: '#1F2937',
        text: '#EABEC3',
        border: '#D9A5AC',
        hover: 'rgba(234, 190, 195, 0.1)',
      },
    },
  },

  // Card colors
  card: {
    light: {
      background: '#FFFFFF',
      border: 'rgba(234, 190, 195, 0.3)',
      shadow: 'rgba(0, 0, 0, 0.1)',
    },
    dark: {
      background: '#46193C',
      border: 'rgba(107, 53, 97, 0.6)',
      shadow: 'rgba(10, 0, 8, 0.6)',
    },
  },

  // Special effects
  effects: {
    glow: 'rgba(255, 194, 209, 0.3)',
    dropShadow: 'rgba(234, 190, 195, 0.3)',
    textShadow: 'rgba(0, 0, 0, 0.1)',
    blur: 'rgba(255, 255, 255, 0.1)',
  },

  // Utility colors
  utility: {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
    neutral: '#6B7280',
  },

  // Special colors
  special: {
    dragMe: '#EC4999',       // Hot pink for drag me star (rgb(236, 73, 153))
    aurora: {
      dark: '#FF94B4',       // Pink aurora for dark mode
      light: {
        1: '#FBCFE8',        // Light pink aurora stop 1
        2: '#FECDD3',        // Light pink aurora stop 2
        3: '#FED7E2',        // Light pink aurora stop 3
      }
    }
  },
} as const;

// Type definitions for better TypeScript support
type ColorTheme = 'light' | 'dark';
type ColorVariant = keyof typeof colors;

export type { ColorTheme, ColorVariant };

// Helper function to get theme-specific colors
export const getThemeColors = (theme: ColorTheme) => ({
  background: colors.background[theme],
  text: colors.text[theme],
  interactive: colors.interactive[theme],
  navigation: colors.navigation[theme],
  button: {
    primary: colors.button.primary[theme],
    secondary: colors.button.secondary[theme],
    outline: colors.button.outline[theme],
  },
  card: colors.card[theme],
});