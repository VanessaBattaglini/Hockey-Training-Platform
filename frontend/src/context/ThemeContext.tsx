/**
 * Theme Context - Global Theme Management
 * Proporciona acceso a temas claro/oscuro y paletas de colores
 */

import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import {
  type ColorMode,
  type FocusArea,
  type Theme,
  getColorsByFocus,
} from '../theme/colors';

// ============================================================================
// INTERFACE
// ============================================================================

interface ThemeContextType {
  mode: ColorMode;
  focus: FocusArea;
  theme: Theme;
  toggleMode: () => void;
  setFocusArea: (area: FocusArea) => void;
  setMode: (mode: ColorMode) => void;
}

// ============================================================================
// CONTEXT
// ============================================================================

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// ============================================================================
// PROVIDER
// ============================================================================

interface ThemeProviderProps {
  children: ReactNode;
  defaultMode?: ColorMode;
  defaultFocus?: FocusArea;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  defaultMode = 'light',
  defaultFocus = 'hiit',
}) => {
  const [mode, setMode] = useState<ColorMode>(defaultMode);
  const [focus, setFocusArea] = useState<FocusArea>(defaultFocus);

  // Detectar preferencia del sistema
  useEffect(() => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedMode = localStorage.getItem('theme-mode') as ColorMode | null;

    if (savedMode) {
      setMode(savedMode);
    } else if (prefersDark) {
      setMode('dark');
    }

    const savedFocus = localStorage.getItem('theme-focus') as FocusArea | null;
    if (savedFocus) {
      setFocusArea(savedFocus);
    }
  }, []);

  // Guardar preferencias
  useEffect(() => {
    localStorage.setItem('theme-mode', mode);
  }, [mode]);

  useEffect(() => {
    localStorage.setItem('theme-focus', focus);
  }, [focus]);

  // Aplicar tema al documento
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme-mode', mode);
    root.setAttribute('data-theme-focus', focus);

    // Establecer variables CSS
    const colors = getColorsByFocus(focus, mode);
    Object.entries(colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
  }, [mode, focus]);

  const theme: Theme = {
    mode,
    focus,
    colors: getColorsByFocus(focus, mode),
  };

  const toggleMode = () => {
    setMode(mode === 'light' ? 'dark' : 'light');
  };

  const value: ThemeContextType = {
    mode,
    focus,
    theme,
    toggleMode,
    setFocusArea,
    setMode,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

// ============================================================================
// HOOK
// ============================================================================

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
