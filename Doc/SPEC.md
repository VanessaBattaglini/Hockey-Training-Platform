# 🏒 Hockey Training Platform - Especificación Completa

## 📋 Visión General

Plataforma profesional de entrenamiento para hockey patín que permite:
- **Organización de circuitos y clases por semana**
- **Tracking de músculos trabajados**
- **Registro de métricas y rendimiento por jugador**
- **Gráficos de progreso individual (meta vs actual)**
- **Análisis de avance por equipo**

---

## 🗄️ Modelos de Base de Datos

### 1. **User (Entrenador/Admin)**
```
- id: UUID
- email: string (unique)
- password: string (hashed)
- firstName: string
- lastName: string
- role: 'admin' | 'coach' | 'viewer'
- createdAt: timestamp
- updatedAt: timestamp
```

### 2. **Team (Equipo)**
```
- id: UUID
- name: string
- description: string
- coachId: FK(User)
- season: string (ej: "2024-2025")
- createdAt: timestamp
- updatedAt: timestamp
```

### 3. **Player (Jugador)**
```
- id: UUID
- teamId: FK(Team)
- firstName: string
- lastName: string
- position: string (ej: "Forward", "Defense", "Goalie")
- number: integer
- dateOfBirth: date
- height: float (cm)
- weight: float (kg)
- createdAt: timestamp
- updatedAt: timestamp
```

### 4. **Goal (Meta Personal)**
```
- id: UUID
- playerId: FK(Player)
- name: string (ej: "Aumentar velocidad")
- targetValue: float
- currentValue: float
- unit: string (ej: "km/h", "kg", "%")
- dueDate: date
- status: 'active' | 'completed' | 'failed'
- createdAt: timestamp
- updatedAt: timestamp
```

### 5. **WeeklyPlan (Plan Semanal)**
```
- id: UUID
- teamId: FK(Team)
- weekNumber: integer
- startDate: date
- endDate: date
- description: string
- createdAt: timestamp
- updatedAt: timestamp
```

### 6. **Workout (Sesión de Entrenamiento)**
```
- id: UUID
- weeklyPlanId: FK(WeeklyPlan)
- name: string (ej: "Circuito de Fuerza")
- dayOfWeek: integer (0-6)
- startTime: time
- endTime: time
- description: string
- workoutType: 'circuit' | 'class' | 'individual'
- createdAt: timestamp
- updatedAt: timestamp
```

### 7. **Exercise (Ejercicio)**
```
- id: UUID
- name: string
- description: string
- muscleGroups: string[] (JSON: ["pecho", "tríceps", "espalda"])
- sets: integer
- reps: integer
- restTime: integer (segundos)
- videoUrl: string (opcional)
- createdAt: timestamp
- updatedAt: timestamp
```

### 8. **WorkoutExercise (Ejercicios en una Sesión)**
```
- id: UUID
- workoutId: FK(Workout)
- exerciseId: FK(Exercise)
- order: integer
- sets: integer
- reps: integer
- createdAt: timestamp
- updatedAt: timestamp
```

### 9. **PlayerMetric (Métrica de Jugador)**
```
- id: UUID
- playerId: FK(Player)
- workoutId: FK(Workout)
- exerciseId: FK(Exercise)
- weight: float (kg)
- reps: integer
- sets: integer
- duration: integer (segundos, para cardio)
- notes: string
- recordedAt: timestamp
- createdAt: timestamp
- updatedAt: timestamp
```

### 10. **PlayerAttendance (Asistencia)**
```
- id: UUID
- playerId: FK(Player)
- workoutId: FK(Workout)
- status: 'attended' | 'absent' | 'excused'
- notes: string
- recordedAt: timestamp
```

---

## 🔌 Rutas API (Backend - Express/TypeScript)

### Auth
- `POST /api/auth/register` - Registrar entrenador
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout

### Teams
- `GET /api/teams` - Listar equipos del coach
- `POST /api/teams` - Crear equipo
- `GET /api/teams/:id` - Detalle de equipo
- `PUT /api/teams/:id` - Actualizar equipo
- `DELETE /api/teams/:id` - Eliminar equipo

### Players
- `GET /api/teams/:teamId/players` - Listar jugadores del equipo
- `POST /api/teams/:teamId/players` - Agregar jugador
- `GET /api/players/:id` - Detalle de jugador
- `PUT /api/players/:id` - Actualizar jugador
- `DELETE /api/players/:id` - Eliminar jugador

### Weekly Plans
- `GET /api/teams/:teamId/weekly-plans` - Listar planes semanales
- `POST /api/teams/:teamId/weekly-plans` - Crear plan semanal
- `GET /api/weekly-plans/:id` - Detalle del plan
- `PUT /api/weekly-plans/:id` - Actualizar plan
- `DELETE /api/weekly-plans/:id` - Eliminar plan

### Workouts
- `GET /api/weekly-plans/:planId/workouts` - Listar sesiones de la semana
- `POST /api/weekly-plans/:planId/workouts` - Crear sesión
- `GET /api/workouts/:id` - Detalle de sesión
- `PUT /api/workouts/:id` - Actualizar sesión
- `DELETE /api/workouts/:id` - Eliminar sesión

### Exercises
- `GET /api/exercises` - Listar ejercicios disponibles
- `POST /api/exercises` - Crear nuevo ejercicio
- `GET /api/exercises/:id` - Detalle de ejercicio
- `PUT /api/exercises/:id` - Actualizar ejercicio

### Metrics & Performance
- `POST /api/players/:playerId/metrics` - Registrar métrica de ejercicio
- `GET /api/players/:playerId/metrics` - Histórico de métricas
- `GET /api/players/:playerId/progress` - Análisis de progreso individual
- `GET /api/teams/:teamId/progress` - Análisis de progreso del equipo
- `GET /api/players/:playerId/goals` - Metas del jugador

### Analytics
- `GET /api/analytics/team/:teamId/overview` - Dashboard equipo
- `GET /api/analytics/player/:playerId/dashboard` - Dashboard jugador
- `GET /api/analytics/muscle-groups/:teamId` - Grupos musculares trabajados

---

## 🎨 Componentes Frontend (React + TypeScript)

### Layouts
- `MainLayout` - Header, sidebar, footer
- `AuthLayout` - Solo para login/registro
- `DashboardLayout` - Con barra lateral de navegación

### Pages
- **Auth**: LoginPage, RegisterPage
- **Dashboard**: OverviewPage (Inicio)
- **Teams**: TeamsPage, TeamDetailPage, CreateTeamPage
- **Players**: PlayersPage, PlayerDetailPage, CreatePlayerPage
- **Training**: WeeklyPlanPage, WorkoutDetailPage, CreateWorkoutPage
- **Metrics**: PlayerMetricsPage, TeamProgressPage
- **Analytics**: TeamAnalyticsDashboard, PlayerAnalyticsDashboard

### Components
- `Navigation` - Barra de navegación
- `TeamCard` - Tarjeta de equipo
- `PlayerCard` - Tarjeta de jugador
- `WorkoutCard` - Tarjeta de sesión
- `ExerciseSelector` - Selector de ejercicios
- `MetricForm` - Formulario de registro de métrica
- `ProgressChart` - Gráfico de progreso (Chart.js o Recharts)
- `GoalTracker` - Seguimiento de metas
- `AttendanceTracker` - Control de asistencia

---

## 📊 Visualizaciones y Gráficos

### Nivel Individual (Jugador)
1. **Progreso Actual vs Meta** (Line Chart)
   - Ej: "Peso levantado" vs "Meta de 100 kg"
2. **Evolución Temporal** (Area Chart)
   - Ej: Progreso en últimas 8 semanas
3. **Comparativa Ejercicios** (Bar Chart)
   - Rendimiento en diferentes ejercicios

### Nivel Equipo
1. **Composición del Equipo** (Pie Chart)
   - Por posición: Forwards, Defensas, Arqueros
2. **Asistencia Promedio** (Line Chart)
3. **Grupos Musculares Trabajados** (Radar Chart)
4. **Progreso Equipo vs Individual** (Comparison Chart)

---

## 🛠️ Stack Técnico

### Backend
- **Framework**: Express.js + TypeScript
- **ORM**: Sequelize (PostgreSQL)
- **Auth**: JWT (jsonwebtoken)
- **Validation**: Joi o Zod
- **Middleware**: CORS, dotenv, helmet
- **Logging**: Winston o Pino

### Frontend
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **UI Components**: Shadcn/ui o Material-UI (opcional)
- **Charts**: Recharts o Chart.js
- **State Management**: Context API o Zustand
- **HTTP Client**: Axios o Fetch API
- **Styling**: Tailwind CSS

### Database
- **PostgreSQL 18**
- **Migrations**: Sequelize CLI

### DevOps
- **Containerization**: Docker (opcional)
- **Deployment**: Vercel (frontend) + Railway/Render (backend)

---

## 📅 Fases de Desarrollo

### Fase 1: Fundación ✅
- [x] Setup básico Express + React + TypeScript
- [x] Configurar PostgreSQL con Sequelize
- [x] Health check endpoint

### Fase 2: Modelos y Auth (PRÓXIMA)
- [ ] Crear todos los modelos Sequelize
- [ ] Implementar autenticación JWT
- [ ] Crear rutas básicas CRUD

### Fase 3: API Completa
- [ ] Implementar todas las rutas
- [ ] Validación de datos
- [ ] Manejo de errores

### Fase 4: Frontend Inicial
- [ ] Estructura de componentes
- [ ] Login/Registro
- [ ] Dashboard básico

### Fase 5: Integración Frontend-Backend
- [ ] Conectar API calls
- [ ] Manejo de estado
- [ ] Autenticación en frontend

### Fase 6: Métricas y Gráficos
- [ ] Endpoints de analytics
- [ ] Componentes de gráficos
- [ ] Dashboard de progreso

### Fase 7: Pulido y Despliegue
- [ ] Testing (Jest, Vitest)
- [ ] Optimización
- [ ] CI/CD
- [ ] Deployment

---

## 📊 Estructura de Carpetas Propuesta

```
backend/
├── src/
│   ├── models/          # Modelos Sequelize
│   ├── routes/          # Rutas API
│   ├── controllers/     # Lógica de negocio
│   ├── middleware/      # Auth, validación
│   ├── config/          # Configuración
│   ├── utils/           # Funciones auxiliares
│   ├── services/        # Lógica de BD
│   └── server.ts        # Entry point

frontend/
├── src/
│   ├── pages/           # Páginas
│   ├── components/      # Componentes reutilizables
│   ├── layouts/         # Layouts
│   ├── hooks/           # Custom hooks
│   ├── services/        # API calls
│   ├── types/           # TypeScript interfaces
│   ├── utils/           # Funciones auxiliares
│   ├── App.tsx
│   └── main.tsx
```

---

## ✅ Siguiente Paso

Empezar con **Fase 2**: Crear modelos Sequelize y autenticación JWT.

¿Confirmamos este plan o necesitas ajustes?
