# 🚀 Próximos Pasos - Fase 3: API Completa

## Status Actual ✅
- ✅ Backend con TypeScript configurado
- ✅ 10 Modelos Sequelize con relaciones
- ✅ Autenticación JWT implementada
- ✅ Base de datos sincronizada
- ✅ Datos de ejemplo cargados

## Fase 3: CRUD API Endpoints

### 1. Team Endpoints (CRUD)
```
POST   /api/teams              - Crear equipo
GET    /api/teams              - Listar mis equipos
GET    /api/teams/:id          - Obtener detalles
PUT    /api/teams/:id          - Actualizar equipo
DELETE /api/teams/:id          - Eliminar equipo
```

**Prioridad**: ⭐⭐⭐ Alta

### 2. Player Endpoints (CRUD)
```
POST   /api/teams/:teamId/players      - Agregar jugador
GET    /api/teams/:teamId/players      - Listar jugadores del equipo
GET    /api/players/:id                - Obtener detalles del jugador
PUT    /api/players/:id                - Actualizar jugador
DELETE /api/players/:id                - Eliminar jugador
```

**Prioridad**: ⭐⭐⭐ Alta

### 3. Weekly Plan Endpoints
```
POST   /api/teams/:teamId/weekly-plans      - Crear plan semanal
GET    /api/teams/:teamId/weekly-plans      - Listar planes
GET    /api/weekly-plans/:id                - Obtener detalles
PUT    /api/weekly-plans/:id                - Actualizar plan
DELETE /api/weekly-plans/:id                - Eliminar plan
```

**Prioridad**: ⭐⭐⭐ Alta

### 4. Workout Endpoints
```
POST   /api/weekly-plans/:planId/workouts      - Crear sesión
GET    /api/weekly-plans/:planId/workouts      - Listar sesiones
GET    /api/workouts/:id                       - Obtener detalles
PUT    /api/workouts/:id                       - Actualizar sesión
DELETE /api/workouts/:id                       - Eliminar sesión
```

**Prioridad**: ⭐⭐⭐ Alta

### 5. Exercise Endpoints
```
GET    /api/exercises              - Listar todos los ejercicios
POST   /api/exercises              - Crear nuevo ejercicio
GET    /api/exercises/:id          - Obtener detalles
PUT    /api/exercises/:id          - Actualizar ejercicio
DELETE /api/exercises/:id          - Eliminar ejercicio
```

**Prioridad**: ⭐⭐ Media

### 6. Metrics Endpoints
```
POST   /api/players/:playerId/metrics          - Registrar métrica
GET    /api/players/:playerId/metrics          - Histórico de métricas
GET    /api/players/:playerId/progress         - Progreso individual
GET    /api/teams/:teamId/progress             - Progreso del equipo
```

**Prioridad**: ⭐⭐⭐ Alta

### 7. Goal Endpoints
```
POST   /api/players/:playerId/goals            - Crear meta
GET    /api/players/:playerId/goals            - Listar metas
PUT    /api/players/:playerId/goals/:goalId    - Actualizar meta
DELETE /api/players/:playerId/goals/:goalId    - Eliminar meta
```

**Prioridad**: ⭐⭐ Media

### 8. Attendance Endpoints
```
POST   /api/workouts/:workoutId/attendance          - Registrar asistencia
GET    /api/workouts/:workoutId/attendance          - Listar asistencia
GET    /api/players/:playerId/attendance            - Historial de asistencia
```

**Prioridad**: ⭐⭐ Media

---

## 📝 Plan de Implementación

### Sprint 1 (Priority = ⭐⭐⭐)
1. **TeamController** + TeamRoutes
   - CRUD completo para Teams
   - Solo el coach puede ver/editar sus teams
   
2. **PlayerController** + PlayerRoutes
   - CRUD completo para Players
   - Solo el coach del team puede agregar jugadores
   
3. **WeeklyPlanController** + WeeklyPlanRoutes
   - CRUD para planes semanales

### Sprint 2 (Priority = ⭐⭐⭐)
4. **WorkoutController** + WorkoutRoutes
   - CRUD para sesiones de entrenamiento
   - Asignar ejercicios a sesiones
   
5. **MetricsController** + MetricsRoutes
   - Registrar métricas de jugadores
   - Endpoints de progreso/analytics

### Sprint 3 (Priority = ⭐⭐)
6. **ExerciseController** + ExerciseRoutes
   - CRUD para ejercicios
   
7. **GoalController** + GoalRoutes
   - CRUD para metas personales
   
8. **AttendanceController** + AttendanceRoutes
   - Registro de asistencia

---

## 🛠️ Estructura por Implementar

Para cada nuevo modelo, crear:

```
controllers/
├── teamController.ts
├── playerController.ts
├── workoutController.ts
├── metricsController.ts
├── ...

routes/
├── teamRoutes.ts
├── playerRoutes.ts
├── workoutRoutes.ts
├── metricsRoutes.ts
├── ...

services/
├── teamService.ts          (Lógica de negocio)
├── playerService.ts
├── workoutService.ts
├── ...

middleware/
├── validation.ts           (Zod validation)
├── authorization.ts        (Role checks)
```

---

## 🔒 Validaciones Necesarias

1. **TeamController**: Solo coaches pueden crear equipos
2. **PlayerController**: Solo el coach del team puede agregar jugadores
3. **WorkoutController**: Solo el coach del team puede crear entrenamientos
4. **MetricsController**: Solo el coach del team puede registrar métricas
5. **Todos**: Validar datos con Zod schemas

---

## 📊 Pasos Detallados

### Paso 1: Crear TeamService
```typescript
// services/teamService.ts
export const getTeamsByCoach = (coachId: string) => {...}
export const createTeam = (data: ITeam) => {...}
export const getTeamById = (id: string) => {...}
export const updateTeam = (id: string, data: Partial<ITeam>) => {...}
export const deleteTeam = (id: string) => {...}
```

### Paso 2: Crear TeamController
```typescript
// controllers/teamController.ts
export const getMyTeams = async (req: AuthRequest, res) => {...}
export const createTeam = async (req: AuthRequest, res) => {...}
export const getTeamById = async (req: AuthRequest, res) => {...}
export const updateTeam = async (req: AuthRequest, res) => {...}
export const deleteTeam = async (req: AuthRequest, res) => {...}
```

### Paso 3: Crear TeamRoutes
```typescript
// routes/teamRoutes.ts
router.get('/', verifyToken, getMyTeams);
router.post('/', verifyToken, createTeam);
router.get('/:id', verifyToken, getTeamById);
router.put('/:id', verifyToken, updateTeam);
router.delete('/:id', verifyToken, deleteTeam);
```

### Paso 4: Actualizar server.ts
```typescript
import teamRoutes from './routes/teamRoutes';
app.use('/api/teams', teamRoutes);
```

---

## ✅ Checklist para Cada Endpoint

- [ ] Service function created
- [ ] Controller function created
- [ ] Route created and mounted
- [ ] TypeScript types defined
- [ ] Validation schema created (Zod)
- [ ] Authorization middleware applied
- [ ] Error handling added
- [ ] Tested with curl/Postman
- [ ] Added to API documentation

---

## 🚀 Comenzar Ahora

Para empezar con Phase 3:

1. Crear `src/services/teamService.ts`
2. Crear `src/controllers/teamController.ts`
3. Crear `src/routes/teamRoutes.ts`
4. Crear `src/middleware/validation.ts`
5. Conectar rutas en `server.ts`
6. Testear endpoints

¿Quieres empezar?

```bash
cd backend
npm run dev
# Abre otra terminal y crea los archivos
```

---

**Target**: Completar Sprint 1 en la próxima sesión
**Estimated Time**: 2-3 horas
**Difficulty**: Medio
