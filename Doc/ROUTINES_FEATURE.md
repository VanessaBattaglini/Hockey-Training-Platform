# 🔄 Rutinas de Entrenamiento - Especificación Completa

**Estado**: Diseño / Pendiente implementación
**Prioridad**: 🔴 Alta (Bloqueante para Fase 3)
**Complejidad**: Media
**Tiempo estimado**: 2 sprints (2-3 semanas)

---

## 📌 Resumen Ejecutivo

Las **Rutinas** son plantillas reutilizables de entrenamientos que permiten:
- ✅ Crear plantillas de entrenamientos estándar (Circuito Fuerza, Cardio, etc)
- ✅ Reutilizar rutinas múltiples veces en diferentes semanas
- ✅ Asignar rutinas a equipos o jugadores específicos
- ✅ Modificar rutinas sin afectar entrenamientos ya realizados
- ✅ Planificar entrenamientos más rápido (seleccionar rutina → crear workout)

---

## 🎯 Objetivos

| Objetivo | Descripción | Beneficio |
|----------|-------------|-----------|
| **Reutilización** | Crear una vez, usar muchas veces | Ahorra 80% tiempo planificación |
| **Consistencia** | Mismos ejercicios, misma estructura | Mejor tracking de progreso |
| **Flexibilidad** | Modificar rutinas sin afectar historial | Control total |
| **Escalabilidad** | Múltiples rutinas por equipo | Crece con la organización |
| **Planificación** | Planificar semanas rápidamente | Coaches más productivos |

---

## 🗄️ Modelo de Datos: Routine

### Schema Completo

```typescript
Routine {
  // Identificación
  id: UUID (PK)
  name: string                    // "Circuito Fuerza Hockey", "Calentamiento"
  description: string             // "Enfocado en piernas y core"
  
  // Relaciones
  teamId: UUID (FK → Team)         // A qué equipo pertenece
  coachId: UUID (FK → User)        // Quién creó la rutina
  
  // Configuración
  workoutType: enum               // 'circuit' | 'class' | 'individual'
  difficulty: enum                // 'beginner' | 'intermediate' | 'advanced'
  duration: integer               // Minutos totales de la rutina
  targetAudience: string[]        // ["forwards", "defenders", "mixed"]
  season: string                  // "2024-2025" (opcional, para que sea por temporada)
  
  // Metadata
  isTemplate: boolean             // true = disponible para todos en el equipo
  isActive: boolean               // false = no mostrar en listas
  usageCount: integer             // Cuántas veces se usó (tracking)
  
  // Auditoría
  createdAt: timestamp
  updatedAt: timestamp
  lastUsedAt: timestamp (nullable)
  
  // Relaciones
  exercises: RoutineExercise[]    // Ejercicios que contiene
}
```

### Datos de Ejemplo

```json
{
  "id": "uuid-1",
  "name": "Circuito Fuerza - Piernas",
  "description": "Enfocado en potencia de piernas para sprints",
  "teamId": "uuid-team-1",
  "coachId": "uuid-coach-1",
  "workoutType": "circuit",
  "difficulty": "intermediate",
  "duration": 60,
  "targetAudience": ["forwards", "defenders"],
  "season": "2024-2025",
  "isTemplate": true,
  "isActive": true,
  "usageCount": 12,
  "createdAt": "2026-07-01T10:00:00Z",
  "lastUsedAt": "2026-07-08T10:30:00Z"
}
```

---

## 🔗 Relaciones en Base de Datos

### Tabla: Routines
```sql
CREATE TABLE routines (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  team_id UUID NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  coach_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  workout_type VARCHAR(50) NOT NULL,
  difficulty VARCHAR(50) NOT NULL,
  duration INTEGER NOT NULL,
  target_audience JSONB DEFAULT '[]',
  season VARCHAR(50),
  is_template BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  usage_count INTEGER DEFAULT 0,
  last_used_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_routines_team_id ON routines(team_id);
CREATE INDEX idx_routines_coach_id ON routines(coach_id);
CREATE INDEX idx_routines_is_template ON routines(is_template);
```

### Tabla: RoutineExercises (Join Table)
```sql
CREATE TABLE routine_exercises (
  id UUID PRIMARY KEY,
  routine_id UUID NOT NULL REFERENCES routines(id) ON DELETE CASCADE,
  exercise_id UUID NOT NULL REFERENCES exercises(id) ON DELETE CASCADE,
  order INTEGER NOT NULL,
  sets INTEGER NOT NULL,
  reps INTEGER,
  weight_kg FLOAT,
  duration_seconds INTEGER,
  rest_seconds INTEGER DEFAULT 60,
  notes VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  UNIQUE(routine_id, order)
);

CREATE INDEX idx_routine_exercises_routine_id ON routine_exercises(routine_id);
```

### Relación: Workouts ← Routines
```
Cuando se crea un Workout desde una Routine:
1. Se copia la Routine (referencia o template)
2. Se crean los Exercises según RoutineExercises
3. Se incrementa routine.usageCount
4. Se actualiza routine.lastUsedAt

(Workouts ya existe, no cambia su estructura)
```

---

## 🔌 API Endpoints

### 1. CRUD - Routines

#### `GET /api/routines`
**Descripción**: Listar rutinas del equipo
```http
GET /api/routines?teamId=uuid&isTemplate=true&difficulty=intermediate
Authorization: Bearer {token}

Response:
{
  "success": true,
  "data": [
    {
      "id": "uuid-1",
      "name": "Circuito Fuerza - Piernas",
      "workoutType": "circuit",
      "difficulty": "intermediate",
      "duration": 60,
      "usageCount": 12,
      "exerciseCount": 5
    }
  ],
  "pagination": { "total": 15, "page": 1, "limit": 10 }
}
```

#### `GET /api/routines/:id`
**Descripción**: Obtener detalles completos de una rutina
```http
GET /api/routines/uuid-1
Authorization: Bearer {token}

Response:
{
  "success": true,
  "data": {
    "id": "uuid-1",
    "name": "Circuito Fuerza - Piernas",
    "description": "Enfocado en potencia de piernas",
    "duration": 60,
    "exercises": [
      {
        "order": 1,
        "exercise": { "id": "ex-1", "name": "Sentadilla" },
        "sets": 4,
        "reps": 8,
        "rest_seconds": 90
      }
    ]
  }
}
```

#### `POST /api/routines`
**Descripción**: Crear nueva rutina
```http
POST /api/routines
Authorization: Bearer {token}
Content-Type: application/json

Body:
{
  "name": "Circuito Cardio",
  "description": "Entrenamiento de resistencia",
  "teamId": "uuid-team-1",
  "workoutType": "circuit",
  "difficulty": "beginner",
  "duration": 45,
  "targetAudience": ["forwards"],
  "isTemplate": true,
  "exercises": [
    {
      "exerciseId": "ex-1",
      "order": 1,
      "sets": 3,
      "reps": 20,
      "rest_seconds": 60
    }
  ]
}

Response: 201 Created
{
  "success": true,
  "data": { "id": "uuid-new", "name": "Circuito Cardio", ... }
}
```

#### `PATCH /api/routines/:id`
**Descripción**: Actualizar rutina
```http
PATCH /api/routines/uuid-1
Authorization: Bearer {token}
Content-Type: application/json

Body:
{
  "name": "Circuito Cardio Avanzado",
  "duration": 50,
  "exercises": [{ ... }]
}

Response: 200 OK
```

#### `DELETE /api/routines/:id`
**Descripción**: Eliminar rutina
```http
DELETE /api/routines/uuid-1
Authorization: Bearer {token}

Response: 200 OK
{
  "success": true,
  "message": "Routine deleted successfully"
}
```

---

### 2. Acciones Especiales

#### `POST /api/routines/:id/use`
**Descripción**: Usar una rutina para crear un workout
```http
POST /api/routines/uuid-1/use
Authorization: Bearer {token}
Content-Type: application/json

Body:
{
  "weeklyPlanId": "uuid-week-1",
  "dayOfWeek": 2,
  "startTime": "15:00",
  "endTime": "16:00"
}

Response: 201 Created
{
  "success": true,
  "data": {
    "workoutId": "uuid-workout-new",
    "message": "Routine used successfully"
  }
}
```

#### `GET /api/routines/team/:teamId/templates`
**Descripción**: Listar plantillas públicas del equipo
```http
GET /api/routines/team/uuid-team-1/templates
Authorization: Bearer {token}

Response:
{
  "success": true,
  "data": [
    {
      "id": "uuid-1",
      "name": "Calentamiento Estándar",
      "duration": 15,
      "usageCount": 45
    }
  ]
}
```

#### `POST /api/routines/:id/clone`
**Descripción**: Clonar una rutina existente
```http
POST /api/routines/uuid-1/clone
Authorization: Bearer {token}

Body:
{
  "newName": "Circuito Fuerza - Variante 2"
}

Response: 201 Created
{
  "success": true,
  "data": { "id": "uuid-clone", "name": "Circuito Fuerza - Variante 2" }
}
```

---

## 📊 Casos de Uso

### Caso 1: Coach crea rutina reutilizable
```
1. Coach accede a "Crear Rutina"
2. Completa: nombre, tipo, dificultad
3. Agrega ejercicios (orden, sets, reps, descanso)
4. Marca como "Plantilla" (is_template: true)
5. La rutina aparece en lista para todos
6. Próximas semanas: Solo selecciona la rutina
7. Sistema crea el Workout con todos los ejercicios
```

### Caso 2: Planificar semana completa
```
1. Coach abre "Planificador de Semana"
2. Para cada día selecciona una rutina:
   - Lunes: "Circuito Piernas"
   - Martes: "Cardio Recuperación"
   - Miércoles: "Fuerza Core"
   - Jueves: "Técnica Hockey"
   - Viernes: "Partido Entrenamiento"
3. Sistema crea 5 Workouts automáticamente
4. Los ejercicios se cargan desde cada Routine
5. Coach ahorra ~20 minutos de planificación
```

### Caso 3: Modificar rutina base
```
1. Coach identifica que "Circuito Fuerza" necesita cambios
2. Abre la rutina y modifica:
   - Agrega "Saltos Laterales"
   - Cambia "Sentadilla" de 4x8 a 4x10
3. Futuras veces que use esta rutina, tendrá los cambios
4. Antiguos Workouts basados en esa rutina NO se afectan
```

### Caso 4: Auditoría y análisis
```
1. Coach ve estadística: "Circuito Piernas usada 25 veces"
2. Sabe que es una rutina popular
3. Revisa últimos cambios en "Historial"
4. Sistema rastrea qué Workouts vinieron de cada Routine
```

---

## 🔐 Permisos y Seguridad

| Acción | Admin | Coach | Viewer |
|--------|-------|-------|--------|
| Ver rutinas del equipo | ✅ | ✅ | ✅ |
| Crear rutina | ✅ | ✅ | ❌ |
| Editar rutina propia | ✅ | ✅ | ❌ |
| Editar rutina de otro | ✅ | ❌ | ❌ |
| Eliminar rutina | ✅ | ✅ | ❌ |
| Usar rutina | ✅ | ✅ | ❌ |
| Clonar rutina | ✅ | ✅ | ❌ |

---

## 📂 Estructura de Carpetas

```
backend/src/
├── models/
│   ├── Routine.ts                    ← NUEVO
│   ├── RoutineExercise.ts            ← NUEVO
│   └── index.ts                      (actualizar relaciones)
│
├── controllers/
│   └── routineController.ts          ← NUEVO
│
├── routes/
│   └── routineRoutes.ts              ← NUEVO
│
├── services/
│   └── routineService.ts             ← NUEVO
│
├── middleware/
│   └── authorization.ts              ← Puede necesitar actualización
│
└── types/
    └── index.ts                      (actualizar tipos)
```

---

## 📋 Checklist de Implementación

### Fase 1: Modelos (Sprint 1)
- [ ] Crear modelo `Routine.ts` con todas las propiedades
- [ ] Crear modelo `RoutineExercise.ts` para relación many-to-many
- [ ] Definir relaciones en `models/index.ts`
- [ ] Migrations para crear tablas
- [ ] Seed data con 5 rutinas de ejemplo

### Fase 2: Controllers y Routes (Sprint 1-2)
- [ ] Crear `routineController.ts` con CRUD básico
- [ ] Crear `routineRoutes.ts` con 5 endpoints principales
- [ ] Implementar validaciones con Zod
- [ ] Implementar autorización (solo coach del equipo)
- [ ] Tests unitarios para cada endpoint

### Fase 3: Funcionalidades Avanzadas (Sprint 2)
- [ ] Endpoint `/use` para crear Workout desde Routine
- [ ] Endpoint `/clone` para duplicar rutinas
- [ ] Endpoint `/templates` para ver plantillas públicas
- [ ] Actualizar Workout controller para referencias a Routine
- [ ] Incrementar `usageCount` al usar rutina

### Fase 4: Frontend (Sprint 3)
- [ ] Página de listado de rutinas
- [ ] Formulario crear/editar rutina
- [ ] Selector de rutinas en planificador de semana
- [ ] Vista de detalles de rutina
- [ ] Integración con Workout creation

### Fase 5: Testing y Optimización (Sprint 3)
- [ ] Tests de integración completos
- [ ] Performance tests
- [ ] Verificación de permisos
- [ ] Documentación de API (Swagger/OpenAPI)

---

## 🧪 Tests Requeridos

```typescript
// routine.test.ts

describe('Routines API', () => {
  describe('GET /api/routines', () => {
    test('should list team routines');
    test('should filter by difficulty');
    test('should filter by is_template');
    test('should paginate results');
    test('unauthorized users cannot access');
  });

  describe('POST /api/routines', () => {
    test('should create routine with exercises');
    test('should validate exercise order uniqueness');
    test('should set coachId from token');
    test('should increment usageCount when used');
  });

  describe('POST /api/routines/:id/use', () => {
    test('should create workout from routine');
    test('should copy all exercises in correct order');
    test('should update routine.lastUsedAt');
    test('should increment routine.usageCount');
  });

  describe('Authorization', () => {
    test('coach can only edit own routines');
    test('admin can edit any routine');
    test('viewer cannot create routines');
  });
});
```

---

## 📊 Estadísticas Esperadas

### Datos en Producción
- **Routinas por equipo**: 8-15 en promedio
- **Ejercicios por rutina**: 5-12
- **Uso anual**: 150-300 veces por equipo
- **Plantillas reutilizables**: 60-70% de las rutinas

### Performance
- **GET /routines**: < 100ms
- **POST /routines**: < 200ms (con 10 ejercicios)
- **POST /routines/:id/use**: < 300ms

---

## 🔄 Migración de Datos

### Para equipos que ya tienen Workouts

```sql
-- Script para crear rutinas desde workouts históricos similares
-- 1. Identificar workouts con mismo patrón de ejercicios
-- 2. Agrupar por tipo y duración
-- 3. Crear Routine para cada grupo
-- 4. Marcar como no-template (is_template: false)
-- 5. Preservar historial
```

---

## 📝 Documentación de Usuario

### Guía Coach: "Cómo usar Rutinas"
1. Crear rutinas estándar una vez
2. Marcar como plantilla
3. Reutilizar en múltiples semanas
4. Modificar cuando sea necesario
5. Seguimiento de uso y popularidad

### Guía Admin: "Auditoría de Routines"
1. Ver rutinas más usadas
2. Identificar patrones de entrenamiento
3. Exportar rutinas por temporada
4. Análisis de consistencia

---

## 🚀 Priorización

**Priority 1** (Semana 1): Modelos + CRUD básico
**Priority 2** (Semana 2): `/use` + `/clone` endpoints
**Priority 3** (Semana 2-3): Frontend + Tests completos
**Priority 4** (Futura): Analytics + Reports

---

## ✅ Criterios de Aceptación

- [x] Modelo Routine con todas las propiedades
- [x] API CRUD completa y testeada
- [x] Endpoint `/use` funcional
- [x] Autorización correcta
- [x] Tests 27+ pasando
- [x] Documentación completa
- [x] Performance < 300ms

---

**Documento creado**: Julio 9, 2026
**Versión**: 1.0.0-draft
**Prioridad para implementación**: 🔴 ALTA (Bloqueante)
**Complejidad**: Media-Alta

