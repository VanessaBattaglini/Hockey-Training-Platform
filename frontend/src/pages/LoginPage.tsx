/**
 * LoginPage
 * Página de autenticación
 */

import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { useTheme } from '../context/ThemeContext';
import '../styles/LoginPage.css';

interface LoginPageProps {
  onLoginSuccess?: (token: string) => void;
  onNavigateToSignup?: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLoginSuccess,
  onNavigateToSignup,
}) => {
  const { theme, toggleMode, setFocusArea } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Error al iniciar sesión');
      }

      const data = await response.json();
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      onLoginSuccess?.(data.token);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Theme Switcher (Top Right) */}
      <div className="login-theme-switcher">
        <button
          onClick={toggleMode}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1.5rem',
            color: 'var(--color-brand_accent)',
          }}
          title={`Cambiar a modo ${theme.mode === 'light' ? 'oscuro' : 'claro'}`}
        >
          {theme.mode === 'light' ? '🌙' : '☀️'}
        </button>
      </div>

      {/* Main Content */}
      <div className="login-wrapper">
        {/* Left Side - Branding */}
        <div className="login-branding">
          <div className="login-logo">🏒</div>
          <h1>Hockey Training Platform</h1>
          <p>Gestiona tus entrenamientos de manera profesional</p>

          {/* Palette Selector */}
          <div className="login-palettes">
            <div className="palette-label">Selecciona tu paleta:</div>
            <div className="palette-buttons">
              <button
                className={`palette-btn ${theme.focus === 'hiit' ? 'active' : ''}`}
                onClick={() => setFocusArea('hiit')}
                title="Alto Rendimiento"
              >
                ⚡ Alto Rendimiento
              </button>
              <button
                className={`palette-btn ${theme.focus === 'analytics' ? 'active' : ''}`}
                onClick={() => setFocusArea('analytics')}
                title="Analítica"
              >
                📊 Analítica
              </button>
              <button
                className={`palette-btn ${theme.focus === 'wellness' ? 'active' : ''}`}
                onClick={() => setFocusArea('wellness')}
                title="Wellness"
              >
                🌿 Wellness
              </button>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="login-form-wrapper">
          <Card title="Iniciar Sesión" variant="elevated" className="login-card">
            <form onSubmit={handleLogin}>
              <Input
                label="Correo Electrónico"
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={setEmail}
                required
                fullWidth
              />

              <Input
                label="Contraseña"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={setPassword}
                required
                fullWidth
              />

              {error && (
                <div
                  style={{
                    padding: '0.75rem 1rem',
                    backgroundColor: 'var(--color-error)',
                    color: 'white',
                    borderRadius: '0.5rem',
                    marginBottom: '1rem',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                  }}
                >
                  {error}
                </div>
              )}

              <Button type="submit" fullWidth disabled={loading} variant="primary">
                {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
              </Button>

              <div className="login-divider">o</div>

              <Button
                type="button"
                fullWidth
                variant="secondary"
                onClick={onNavigateToSignup}
                disabled={loading}
              >
                Crear una cuenta
              </Button>

              <p className="login-footer-text">
                Demo: usa cualquier email y contraseña "demo" para pruebas
              </p>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
