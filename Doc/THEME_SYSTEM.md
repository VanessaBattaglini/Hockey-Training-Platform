# 🎨 Sistema de Temas - Light/Dark Mode

**Hockey Training Platform - Paleta de Colores Adaptable**

---

## 📋 Resumen

Sistema de temas con 3 paletas de colores independientes que cambian automáticamente entre modo claro y oscuro:

1. **🏋️ Alto Rendimiento** (Coral) - HIIT, Pesas, Entrenamientos intensos
2. **📊 Técnica/Analítica** (Azul) - Métricas, Gráficos, Zonas cardíacas
3. **🌿 Fitness Moderno** (Verde) - Hábitos, Constancia, Bienestar

---

## 🎯 Paletas de Colores

### 1. Alto Rendimiento (HIIT) - Coral/Rojo

#### Modo Claro ☀️
```
bg_primary:      #FFFFFF      (Blanco Puro)
brand_accent:    #E11D48      (Rojo Coral Vivo)
text_primary:    #0F172A      (Gris Pizarra)
text_secondary:  #64748B      (Gris Medio)
border:          #E2E8F0      (Borde Claro)
background_alt:  #F8FAFC      (Off-White)
```

#### Modo Oscuro 🌙
```
bg_primary:      #0F172A      (Gris Pizarra Oscuro)
brand_accent:    #FB7185      (Coral Pastel Neón)
text_primary:    #F8FAFC      (Off-White)
text_secondary:  #CBD5E1      (Gris Claro)
border:          #334155      (Borde Oscuro)
background_alt:  #1E293B      (Fondo Alterno)
```

---

### 2. Técnica/Analítica - Azul

#### Modo Claro ☀️
```
bg_primary:      #F8FAFC      (Gris Claro Glaciar)
brand_accent:    #0284C7      (Azul Océano)
text_primary:    #1E293B      (Gris Oscuro)
text_secondary:  #64748B      (Gris Medio)
border:          #E2E8F0      (Borde Claro)
background_alt:  #FFFFFF      (Blanco)
```

#### Modo Oscuro 🌙
```
bg_primary:      #020617      (Negro Profundo Tech)
brand_accent:    #38BDF8      (Cian/Azul Eléctrico)
text_primary:    #E2E8F0      (Gris Platino)
text_secondary:  #94A3B8      (Gris Claro)
border:          #1E293B      (Borde Oscuro)
background_alt:  #0F172A      (Fondo Alterno)
```

---

### 3. Fitness Moderno/Salud - Verde

#### Modo Claro ☀️
```
bg_primary:      #FCFBF9      (Crema Suave/Arena)
brand_accent:    #15803D      (Verde Bosque)
text_primary:    #1C1917      (Gris Grafito)
text_secondary:  #78716C      (Gris Medio)
border:          #E7E5E4      (Borde Claro)
background_alt:  #F5F5F4      (Fondo Alterno)
```

#### Modo Oscuro 🌙
```
bg_primary:      #18181B      (Gris Asfalto Neutral)
brand_accent:    #22C55E      (Verde Lima/Neo-Mint)
text_primary:    #F4F4F5      (Gris Claro Neutro)
text_secondary:  #A1A1AA      (Gris Claro)
border:          #3F3F46      (Borde Oscuro)
background_alt:  #27272A      (Fondo Alterno)
```

---

## 🔧 Implementación

### 1. Estructura de Archivos

```
frontend/src/
├── theme/
│   ├── colors.ts              # Definiciones de colores
│   └── globals.css            # Variables CSS y estilos globales
├── context/
│   └── ThemeContext.tsx       # Context del tema
├── components/
│   ├── ThemeSwitcher.tsx      # Componente de control
│   └── ThemeSwitcher.css      # Estilos del switcher
└── App.tsx                    # (Usar ThemeProvider aquí)
```

### 2. Uso en App.tsx

```typescript
import { ThemeProvider } from './context/ThemeContext';
import ThemeSwitcher from './components/ThemeSwitcher';
import './theme/globals.css';

function App() {
  return (
    <ThemeProvider defaultMode="light" defaultFocus="hiit">
      <div className="app">
        <ThemeSwitcher />
        {/* Resto de la aplicación */}
      </div>
    </ThemeProvider>
  );
}

export default App;
```

### 3. Hook useTheme()

```typescript
import { useTheme } from '../context/ThemeContext';

function MyComponent() {
  const { mode, focus, theme, toggleMode, setFocusArea } = useTheme();

  return (
    <div style={{ color: theme.colors.text_primary }}>
      Modo: {mode}
      Paleta: {focus}
    </div>
  );
}
```

---

## 💅 Uso de Colores en CSS

### Via Variables CSS

```css
/* Automáticamente disponibles gracias a ThemeContext */
body {
  background-color: var(--color-bg_primary);
  color: var(--color-text_primary);
  border: 1px solid var(--color-border);
}

button {
  background-color: var(--color-brand_accent);
  color: var(--color-bg_primary);
}
```

### Via JavaScript/React

```typescript
import { useTheme } from '../context/ThemeContext';

function Card() {
  const { theme } = useTheme();

  return (
    <div
      style={{
        backgroundColor: theme.colors.background_alt,
        borderColor: theme.colors.border,
        color: theme.colors.text_primary,
      }}
    >
      Contenido
    </div>
  );
}
```

---

## 🎮 Control de Temas

### ThemeSwitcher Component

Proporciona interfaz para:
- Cambiar entre modo claro/oscuro (☀️ / 🌙)
- Seleccionar paleta de colores (3 opciones)

```typescript
<ThemeSwitcher />
```

Automáticamente:
- Detecta preferencia del sistema
- Guarda en localStorage
- Aplica clases y variables CSS
- Persiste entre sesiones

---

## 📱 Responsive Design

### Desktop
```
[☀️ 🌙] [🏋️ Alto Rendimiento] [📊 Técnica] [🌿 Salud]
```

### Tablet/Mobile
```
[☀️ 🌙]
[🏋️]
[📊]
[🌿]
```

---

## 🎨 Ejemplos de Uso

### Ejemplo 1: Card Dinámico

```typescript
function TrainingCard() {
  const { theme } = useTheme();

  return (
    <div
      className="card"
      style={{
        backgroundColor: theme.colors.background_alt,
        borderColor: theme.colors.brand_accent,
      }}
    >
      <h3 style={{ color: theme.colors.brand_accent }}>
        Entrenamiento
      </h3>
      <p style={{ color: theme.colors.text_secondary }}>
        Descripción
      </p>
    </div>
  );
}
```

### Ejemplo 2: Button Personalizado

```typescript
function ActionButton() {
  const { theme } = useTheme();

  return (
    <button
      style={{
        backgroundColor: theme.colors.brand_accent,
        color: theme.colors.bg_primary,
      }}
    >
      Acción
    </button>
  );
}
```

### Ejemplo 3: Conditional Styling

```typescript
function Dashboard() {
  const { mode, focus } = useTheme();

  return (
    <div>
      {focus === 'analytics' && (
        <AnalyticsView />
      )}
      {focus === 'wellness' && (
        <WellnessView />
      )}
      {focus === 'hiit' && (
        <HIITView />
      )}
    </div>
  );
}
```

---

## 🔄 Cambios de Tema en Runtime

```typescript
function SettingsPanel() {
  const { mode, focus, setMode, setFocusArea } = useTheme();

  return (
    <div>
      <button onClick={() => setMode('light')}>
        Modo Claro
      </button>
      <button onClick={() => setMode('dark')}>
        Modo Oscuro
      </button>
      <button onClick={() => setFocusArea('hiit')}>
        Alto Rendimiento
      </button>
      <button onClick={() => setFocusArea('analytics')}>
        Técnica
      </button>
      <button onClick={() => setFocusArea('wellness')}>
        Salud
      </button>
    </div>
  );
}
```

---

## 💾 Persistencia

Los temas se guardan automáticamente en localStorage:

```
theme-mode: 'light' | 'dark'
theme-focus: 'hiit' | 'analytics' | 'wellness'
```

Se recuperan al recargar la página.

---

## 🌐 Atributos HTML

Durante runtime, el elemento `<html>` recibe atributos:

```html
<html
  data-theme-mode="light"
  data-theme-focus="hiit"
  style="--color-bg_primary: #FFFFFF; ..."
>
```

Útil para CSS selectores:

```css
html[data-theme-mode="dark"] {
  /* Estilos solo en modo oscuro */
}

html[data-theme-focus="analytics"] {
  /* Estilos solo para paleta análitica */
}
```

---

## 📊 Variables CSS Disponibles

Todas estas variables están disponibles en cualquier componente CSS:

```css
--color-bg_primary       /* Fondo principal */
--color-brand_accent     /* Acento/CTA */
--color-text_primary     /* Texto principal */
--color-text_secondary   /* Texto secundario */
--color-border          /* Bordes */
--color-background_alt  /* Fondo alterno */
--color-success         /* Verde éxito */
--color-warning         /* Amarillo advertencia */
--color-error           /* Rojo error */
```

---

## ✅ Checklist de Implementación

- [x] Definición de 3 paletas de colores
- [x] Modo claro/oscuro para cada paleta
- [x] Context React para gestión global
- [x] Hook useTheme() para acceso fácil
- [x] Variables CSS dinámicas
- [x] Componente ThemeSwitcher
- [x] Persistencia en localStorage
- [x] Detección de preferencia del sistema
- [x] Estilos globales completos
- [x] Responsive design
- [x] Documentación

---

## 🚀 Próximos Pasos

1. Integrar en App.tsx
2. Probar en componentes existentes
3. Ajustar colores según feedback
4. Agregar más variaciones (si es necesario)
5. Temas personalizados por usuario

---

**Implementado**: Julio 10, 2026
**Versión**: 1.0.0
**Status**: ✅ Listo para usar

