/**
 * ComponentShowcase
 * Página de demostración de todos los componentes UI
 */

import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Navbar } from '../components/Navbar';
import { useTheme } from '../context/ThemeContext';

export const ComponentShowcase: React.FC = () => {
  const { theme, toggleMode, setFocusArea } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');

  const navItems = [
    { label: 'Dashboard', href: '/', icon: '📊', active: true },
    { label: 'Equipos', href: '/teams', icon: '👥' },
    { label: 'Entrenamientos', href: '/workouts', icon: '⚡' },
    { label: 'Rutinas', href: '/routines', icon: '📋' },
  ];

  const dropdownItems = [
    { label: 'Mi Perfil', icon: '👤' },
    { label: 'Configuración', icon: '⚙️' },
  ];

  const containerStyles: React.CSSProperties = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem 1.5rem',
    color: 'var(--color-text_primary)',
  };

  const sectionStyles: React.CSSProperties = {
    marginBottom: '3rem',
  };

  const h1Styles: React.CSSProperties = {
    fontSize: '2.5rem',
    marginBottom: '0.5rem',
    color: 'var(--color-brand_accent)',
    fontWeight: 700,
  };

  const subtextStyles: React.CSSProperties = {
    fontSize: '1.125rem',
    color: 'var(--color-text_secondary)',
    marginBottom: '1.5rem',
  };

  const h2Styles: React.CSSProperties = {
    fontSize: '1.75rem',
    marginBottom: '1.5rem',
    color: 'var(--color-text_primary)',
    fontWeight: 700,
  };

  const gridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem',
  };

  const buttonGroupStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.5rem',
  };

  const colorGridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '1.5rem',
  };

  return (
    <div>
      {/* Navbar */}
      <Navbar
        brand="Hockey Training"
        brandIcon="🏒"
        items={navItems}
        userInfo={{
          name: 'Daniel Alvarado',
          role: 'Entrenador',
          avatar: 'DA',
        }}
        dropdownItems={dropdownItems}
        onLogout={() => console.log('Logout')}
        themeToggle={
          <button
            onClick={toggleMode}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1.25rem',
            }}
          >
            {theme.mode === 'light' ? '🌙' : '☀️'}
          </button>
        }
      />

      {/* Main Content */}
      <div style={containerStyles}>
        {/* Header */}
        <section style={sectionStyles}>
          <h1 style={h1Styles}>🎨 Component Showcase</h1>
          <p style={subtextStyles}>
            Demostración de todos los componentes UI con integración del sistema de temas
          </p>
        </section>

        {/* Theme Controls */}
        <section style={sectionStyles}>
          <h2 style={h2Styles}>Configuración de Tema</h2>
          <Card title="Opciones de Tema" variant="elevated">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <label style={{ fontWeight: 600, fontSize: '0.9375rem' }}>Modo:</label>
                <Button variant={theme.mode === 'light' ? 'primary' : 'secondary'} onClick={toggleMode}>
                  {theme.mode === 'light' ? '☀️ Claro' : '🌙 Oscuro'}
                </Button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <label style={{ fontWeight: 600, fontSize: '0.9375rem' }}>Paleta de Colores:</label>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <Button
                    variant={theme.focus === 'hiit' ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => setFocusArea('hiit')}
                  >
                    ⚡ Alto Rendimiento
                  </Button>
                  <Button
                    variant={theme.focus === 'analytics' ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => setFocusArea('analytics')}
                  >
                    📊 Analítica
                  </Button>
                  <Button
                    variant={theme.focus === 'wellness' ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => setFocusArea('wellness')}
                  >
                    🌿 Wellness
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Buttons */}
        <section style={sectionStyles}>
          <h2 style={h2Styles}>Botones</h2>
          <Card title="Button Component" variant="elevated">
            <div style={gridStyles}>
              <div>
                <h4 style={{ marginBottom: '1rem' }}>Variantes</h4>
                <div style={buttonGroupStyles}>
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="success">Success</Button>
                  <Button variant="danger">Danger</Button>
                </div>
              </div>

              <div>
                <h4 style={{ marginBottom: '1rem' }}>Tamaños</h4>
                <div style={buttonGroupStyles}>
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                </div>
              </div>

              <div>
                <h4 style={{ marginBottom: '1rem' }}>Estados</h4>
                <div style={buttonGroupStyles}>
                  <Button>Normal</Button>
                  <Button disabled>Disabled</Button>
                  <Button fullWidth>Full Width</Button>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Cards */}
        <section style={sectionStyles}>
          <h2 style={h2Styles}>Tarjetas</h2>
          <div style={gridStyles}>
            <Card title="Card Default" subtitle="Variante por defecto" variant="default">
              <p>Esta es una tarjeta con la variante por defecto.</p>
            </Card>

            <Card title="Card Outlined" subtitle="Variante outlined" variant="outlined">
              <p>Esta es una tarjeta con borde.</p>
            </Card>

            <Card
              title="Card Elevated"
              subtitle="Variante elevated"
              variant="elevated"
              hoverable
            >
              <p>Esta es una tarjeta con sombra elevada e interactiva.</p>
            </Card>

            <Card
              title="Card con Footer"
              subtitle="Tarjeta con acciones"
              footer={
                <div style={{ width: '100%', display: 'flex', gap: '0.5rem' }}>
                  <Button variant="primary" size="sm">
                    Guardar
                  </Button>
                  <Button variant="secondary" size="sm">
                    Cancelar
                  </Button>
                </div>
              }
            >
              <p>Esta tarjeta tiene un footer con acciones.</p>
            </Card>
          </div>
        </section>

        {/* Inputs */}
        <section style={sectionStyles}>
          <h2 style={h2Styles}>Campos de Entrada</h2>
          <Card title="Input Component" variant="elevated">
            <div style={{ maxWidth: '400px' }}>
              <Input
                label="Nombre Completo"
                placeholder="John Doe"
                type="text"
                value={fullName}
                onChange={setFullName}
                required
              />

              <Input
                label="Correo Electrónico"
                placeholder="john@example.com"
                type="email"
                value={email}
                onChange={setEmail}
                required
              />

              <Input
                label="Contraseña"
                placeholder="••••••••"
                type="password"
                value={password}
                onChange={setPassword}
                required
              />

              <Input
                label="Con Helper"
                placeholder="Ingresa tu teléfono"
                type="tel"
                helper="Formato: +56 9 XXXX XXXX"
              />

              <Input
                label="Con Error"
                placeholder="Campo con error"
                type="text"
                error="Este campo es requerido"
              />

              <Input
                label="Con Warning"
                placeholder="Campo con advertencia"
                type="text"
                warning="Verifica tu entrada"
              />

              <Input
                label="Con Éxito"
                placeholder="Campo completado"
                type="text"
                success="Campo válido"
              />

              <Input
                label="Deshabilitado"
                placeholder="No se puede editar"
                type="text"
                disabled
              />
            </div>
          </Card>
        </section>

        {/* Color System Info */}
        <section style={sectionStyles}>
          <h2 style={h2Styles}>Sistema de Colores Actual</h2>
          <Card title="Colores Activos" variant="elevated">
            <div style={colorGridStyles}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
                <div
                  style={{
                    width: '100%',
                    height: '100px',
                    backgroundColor: theme.colors.bg_primary,
                    borderRadius: '0.5rem',
                    border: '1px solid var(--color-border)',
                  }}
                />
                <p style={{ margin: 0, fontWeight: 600, fontSize: '0.875rem' }}>bg_primary</p>
                <code style={{
                  fontSize: '0.75rem',
                  backgroundColor: 'var(--color-background_alt)',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '0.25rem',
                }}>
                  {theme.colors.bg_primary}
                </code>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
                <div
                  style={{
                    width: '100%',
                    height: '100px',
                    backgroundColor: theme.colors.brand_accent,
                    borderRadius: '0.5rem',
                    border: '1px solid var(--color-border)',
                  }}
                />
                <p style={{ margin: 0, fontWeight: 600, fontSize: '0.875rem' }}>brand_accent</p>
                <code style={{
                  fontSize: '0.75rem',
                  backgroundColor: 'var(--color-background_alt)',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '0.25rem',
                }}>
                  {theme.colors.brand_accent}
                </code>
              </div>
            </div>

            <div style={{ marginTop: '2rem' }}>
              <h4 style={{ marginBottom: '1rem' }}>Información del Tema</h4>
              <p style={{ margin: '0.5rem 0' }}>
                <strong>Modo:</strong> {theme.mode}
              </p>
              <p style={{ margin: '0.5rem 0' }}>
                <strong>Paleta:</strong> {theme.focus}
              </p>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default ComponentShowcase;
