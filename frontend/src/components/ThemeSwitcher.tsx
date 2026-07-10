/**
 * Theme Switcher Component
 * Permite cambiar entre modo claro/oscuro y seleccionar paleta de colores
 */

import React from 'react';
import { useTheme } from '../context/ThemeContext';
import './ThemeSwitcher.css';

const FOCUS_AREAS = [
  {
    id: 'hiit',
    label: '🏋️ Alto Rendimiento',
    description: 'HIIT, Pesas, Intenso',
  },
  {
    id: 'analytics',
    label: '📊 Técnica',
    description: 'Métricas, Gráficos',
  },
  {
    id: 'wellness',
    label: '🌿 Salud',
    description: 'Hábitos, Bienestar',
  },
];

export const ThemeSwitcher: React.FC = () => {
  const { mode, focus, toggleMode, setFocusArea } = useTheme();

  return (
    <div className="theme-switcher">
      <div className="theme-mode-toggle">
        <button
          className={`mode-btn ${mode === 'light' ? 'active' : ''}`}
          onClick={() => toggleMode()}
          aria-label="Modo claro"
          title="Activar modo claro"
        >
          ☀️
        </button>
        <button
          className={`mode-btn ${mode === 'dark' ? 'active' : ''}`}
          onClick={() => toggleMode()}
          aria-label="Modo oscuro"
          title="Activar modo oscuro"
        >
          🌙
        </button>
      </div>

      <div className="theme-focus-selector">
        {FOCUS_AREAS.map((area) => (
          <button
            key={area.id}
            className={`focus-btn ${focus === area.id ? 'active' : ''}`}
            onClick={() => setFocusArea(area.id as any)}
            title={area.description}
          >
            <span className="focus-label">{area.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ThemeSwitcher;
