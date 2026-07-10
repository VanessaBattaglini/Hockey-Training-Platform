/**
 * Color System - Hockey Training Platform
 * Sistema de colores adaptable a modo claro/oscuro con 3 paletas temáticas
 */

// ============================================================================
// TIPO DE PALETA
// ============================================================================

export type ColorMode = 'light' | 'dark';
export type FocusArea = 'hiit' | 'analytics' | 'wellness';

// ============================================================================
// PALETA 1: ALTO RENDIMIENTO / FUERZA
// Rojo Coral - Para entrenamientos intensos, HIIT, pesas
// ============================================================================

export const HIIT_COLORS = {
  light: {
    bg_primary: '#FFFFFF',        // Blanco Puro
    brand_accent: '#E11D48',      // Rojo Coral Vivo
    text_primary: '#0F172A',      // Gris Pizarra
    text_secondary: '#64748B',    // Gris medio
    border: '#E2E8F0',            // Borde claro
    background_alt: '#F8FAFC',    // Fondo alterno
    success: '#22C55E',           // Verde
    warning: '#EAB308',           // Amarillo
    error: '#EF4444',             // Rojo puro
  },
  dark: {
    bg_primary: '#0F172A',        // Gris Pizarra Oscuro
    brand_accent: '#FB7185',      // Coral Pastel Neón
    text_primary: '#F8FAFC',      // Off-White
    text_secondary: '#CBD5E1',    // Gris claro
    border: '#334155',            // Borde oscuro
    background_alt: '#1E293B',    // Fondo alterno oscuro
    success: '#16A34A',           // Verde oscuro
    warning: '#CA8A04',           // Amarillo oscuro
    error: '#DC2626',             // Rojo oscuro
  },
};

// ============================================================================
// PALETA 2: TÉCNICA / ANALÍTICA
// Azul Océano - Para métricas, gráficos, zonas cardíacas
// ============================================================================

export const ANALYTICS_COLORS = {
  light: {
    bg_primary: '#F8FAFC',        // Gris Claro Glaciar
    brand_accent: '#0284C7',      // Azul Océano
    text_primary: '#1E293B',      // Gris Oscuro
    text_secondary: '#64748B',    // Gris medio
    border: '#E2E8F0',            // Borde claro
    background_alt: '#FFFFFF',    // Fondo alterno
    success: '#22C55E',           // Verde
    warning: '#EAB308',           // Amarillo
    error: '#EF4444',             // Rojo puro
  },
  dark: {
    bg_primary: '#020617',        // Negro Profundo Tech
    brand_accent: '#38BDF8',      // Cian / Azul Eléctrico
    text_primary: '#E2E8F0',      // Gris Platino
    text_secondary: '#94A3B8',    // Gris claro
    border: '#1E293B',            // Borde oscuro
    background_alt: '#0F172A',    // Fondo alterno oscuro
    success: '#16A34A',           // Verde oscuro
    warning: '#CA8A04',           // Amarillo oscuro
    error: '#DC2626',             // Rojo oscuro
  },
};

// ============================================================================
// PALETA 3: FITNESS MODERNO / SALUD
// Verde Bosque - Para hábitos, constancia, bienestar
// ============================================================================

export const WELLNESS_COLORS = {
  light: {
    bg_primary: '#FCFBF9',        // Crema Suave / Arena
    brand_accent: '#15803D',      // Verde Bosque
    text_primary: '#1C1917',      // Gris Grafito
    text_secondary: '#78716C',    // Gris medio
    border: '#E7E5E4',            // Borde claro
    background_alt: '#F5F5F4',    // Fondo alterno
    success: '#22C55E',           // Verde
    warning: '#EAB308',           // Amarillo
    error: '#EF4444',             // Rojo puro
  },
  dark: {
    bg_primary: '#18181B',        // Gris Asfalto Neutral
    brand_accent: '#22C55E',      // Verde Lima / Neo-Mint
    text_primary: '#F4F4F5',      // Gris Claro Neutro
    text_secondary: '#A1A1AA',    // Gris claro
    border: '#3F3F46',            // Borde oscuro
    background_alt: '#27272A',    // Fondo alterno oscuro
    success: '#16A34A',           // Verde oscuro
    warning: '#CA8A04',           // Amarillo oscuro
    error: '#DC2626',             // Rojo oscuro
  },
};

// ============================================================================
// FUNCIÓN AUXILIAR: GET COLORS BY FOCUS AREA AND MODE
// ============================================================================

export const getColorsByFocus = (focus: FocusArea, mode: ColorMode) => {
  const palettes = {
    hiit: HIIT_COLORS,
    analytics: ANALYTICS_COLORS,
    wellness: WELLNESS_COLORS,
  };

  return palettes[focus][mode];
};

// ============================================================================
// COLORES COMUNES / SEMÁNTICOS
// ============================================================================

export const SEMANTIC_COLORS = {
  // Estados
  success: '#22C55E',
  warning: '#EAB308',
  error: '#EF4444',
  info: '#0284C7',

  // Transparencias (usado en overlays, etc)
  overlay_light: 'rgba(255, 255, 255, 0.8)',
  overlay_dark: 'rgba(15, 23, 42, 0.8)',

  // Sombras
  shadow_light: 'rgba(0, 0, 0, 0.1)',
  shadow_dark: 'rgba(0, 0, 0, 0.3)',
};

// ============================================================================
// PALETA EXTENDIDA CON VARIACIONES DE OPACIDAD
// ============================================================================

export const createColorWithOpacity = (hexColor: string, opacity: number): string => {
  const r = parseInt(hexColor.slice(1, 3), 16);
  const g = parseInt(hexColor.slice(3, 5), 16);
  const b = parseInt(hexColor.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};

// ============================================================================
// EXPORT DE TIPOS
// ============================================================================

export interface Colors {
  bg_primary: string;
  brand_accent: string;
  text_primary: string;
  text_secondary: string;
  border: string;
  background_alt: string;
  success: string;
  warning: string;
  error: string;
}

export interface Theme {
  mode: ColorMode;
  focus: FocusArea;
  colors: Colors;
}
