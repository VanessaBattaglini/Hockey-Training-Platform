# 📊 Rutinas - Diagramas y Visualizaciones

---

## 1️⃣ Diagrama de Flujo: Crear y Usar Rutina

```
┌─────────────────────────────────────────────────────────────────┐
│ COACH CREA RUTINA (Una sola vez)                                │
└─────────────────────────────────────────────────────────────────┘
                            ↓
                ┌───────────────────────┐
                │ Routine               │
                ├───────────────────────┤
                │ id: uuid              │
                │ name: string          │
                │ teamId: uuid          │
                │ duration: 60          │
                │ isTemplate: true ✨   │
                │ usageCount: 0         │
                └───────────────────────┘
                            ↓
            ┌───────────────────────────────────────┐
            │ Agrega 5-10 Ejercicios a la Rutina    │
            └───────────────────────────────────────┘
                            ↓
        ┌──────────────────────────────────────────────────┐
        │ RoutineExercise Table (5-10 registros)           │
        ├──────────────────────────────────────────────────┤
        │ 1. Sentadilla (4x8, 90s descanso)               │
        │ 2. Peso Muerto (4x6, 120s descanso)             │
        │ 3. Extensión de Piernas (3x12, 60s descanso)    │
        │ 4. Flexión de Piernas (3x12, 60s descanso)      │
        │ 5. Saltos Laterales (3x15, 45s descanso)        │
        └──────────────────────────────────────────────────┘
                            ↓
            ✅ RUTINA LISTA PARA USAR
                            
═══════════════════════════════════════════════════════════════════

            COACH USA RUTINA (Una vez por semana)
            ↓
┌─────────────────────────────────────────────────────────────────┐
│ Coach abre Planificador de Semana                               │
│ ┌────────────────────────────────────────────────────────────┐  │
│ │ Lunes:     [Selecciona Rutina ▼] → Circuito Piernas       │  │
│ │ Martes:    [Selecciona Rutina ▼] → Técnica Hockey         │  │
│ │ Miércoles: [Selecciona Rutina ▼] → Fuerza Core            │  │
│ │ Jueves:    [Selecciona Rutina ▼] → Recuperación           │  │
│ │                    [GUARDAR]                               │  │
│ └────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                            ↓
            POST /api/routines/uuid-1/use
            ↓
    ┌─────────────────────────────────────┐
    │ Sistema Automáticamente:             │
    ├─────────────────────────────────────┤
    │ 1. Crea Workout                      │
    │ 2. Copia 5 RoutineExercises →        │
    │    WorkoutExercises                  │
    │ 3. Incrementa routine.usageCount     │
    │ 4. Actualiza lastUsedAt              │
    │ 5. Retorna workoutId                 │
    └─────────────────────────────────────┘
            ↓
    ┌──────────────────────────────────────────┐
    │ WeeklyPlan                               │
    ├──────────────────────────────────────────┤
    │ Lunes: Workout (From Routine #1)        │
    │  ├─ Exercise 1: Sentadilla              │
    │  ├─ Exercise 2: Peso Muerto             │
    │  └─ ... (5 más)                         │
    │                                          │
    │ Martes: Workout (From Routine #2)       │
    │  └─ ... (5-10 ejercicios)               │
    │ ...                                      │
    └──────────────────────────────────────────┘
            ↓
    ✅ SEMANA DE ENTRENAMIENTO COMPLETA
       Creada en 3 minutos (sin manual)
```

---

## 2️⃣ Diagrama de Relaciones en Base de Datos

### Estado Actual (Fase 2)
```
User (Coach)
  │
  ├─── Team
  │     │
  │     ├─── Player
  │     │     ├─── Goal
  │     │     ├─── PlayerMetric
  │     │     └─── PlayerAttendance
  │     │
  │     └─── WeeklyPlan
  │           │
  │           └─── Workout
  │                 │
  │                 └─── WorkoutExercise
  │                       │
  │                       └─── Exercise
  │
  └─── [Crea Workouts directamente]
```

### Estado Futuro (Con Routines)
```
User (Coach)
  │
  ├─── Team
  │     │
  │     ├─── Player
  │     │     ├─── Goal
  │     │     ├─── PlayerMetric
  │     │     └─── PlayerAttendance
  │     │
  │     ├─── Routine ⭐ NUEVA
  │     │     │
  │     │     └─── RoutineExercise ⭐ NUEVA
  │     │           │
  │     │           └─── Exercise
  │     │
  │     └─── WeeklyPlan
  │           │
  │           └─── Workout (ahora referencia Routine)
  │                 │
  │                 ├─── routineId: FK ⭐ NUEVO
  │                 │
  │                 └─── WorkoutExercise
  │                       │
  │                       └─── Exercise
  │
  └─── [Crea Workouts desde Routines] ⭐ FLUJO MEJORADO
```

### ER Diagram Simplificado
```
┌─────────────┐           ┌──────────────┐
│    User     │           │    Team      │
├─────────────┤◄──────────┤──────────────┤
│ id (PK)     │ coachId   │ id (PK)      │
│ email       │           │ name         │
│ password    │           │ coachId (FK) │
└─────────────┘           └──────────────┘
                                ▲
                    ┌───────────┤
                    │           │
            ┌───────┴─────┐ ┌───┴──────────┐
            │   Player    │ │   Routine ⭐ │
            ├─────────────┤ ├──────────────┤
            │ id (PK)     │ │ id (PK)      │
            │ teamId (FK) │ │ teamId (FK)  │
            │ name        │ │ coachId (FK) │
            └─────────────┘ │ name         │
                            │ isTemplate   │
                            │ usageCount   │
                            └───────┬──────┘
                                    │
                        ┌───────────┴───────────┐
                        │                       │
                ┌───────┴──────────┐    ┌──────┴──────────┐
                │ RoutineExercise⭐│    │    Workout      │
                ├──────────────────┤    ├─────────────────┤
                │ id (PK)          │    │ id (PK)         │
                │ routineId (FK)   │    │ routineId (FK)⭐│
                │ exerciseId (FK)  │    │ weeklyPlanId(FK)│
                │ order            │    │ name            │
                │ sets             │    │ dayOfWeek       │
                │ reps             │    └─────────────────┘
                └────────┬─────────┘            │
                         │                      │
                         └──────────┬───────────┘
                                    │
                          ┌─────────┴──────────┐
                          │ WorkoutExercise    │
                          ├────────────────────┤
                          │ id (PK)            │
                          │ workoutId (FK)     │
                          │ exerciseId (FK)    │
                          │ order              │
                          │ sets, reps, etc    │
                          └────────────────────┘
```

---

## 3️⃣ Comparación Visual: Antes vs Después

### 🔴 ANTES: Workflow Sin Rutinas

```
Semana 1:
┌────────────────────────────────────────────────────────┐
│ Coach: Debo planificar la semana                        │
│                                                        │
│ 50 minutos después...                                 │
│                                                        │
│ Lunes:                                                │
│ ├─ Crea Workout "Circuito Piernas"  (2 min)          │
│ ├─ Agrega "Sentadilla" 4x8         (3 min)           │
│ ├─ Agrega "Peso Muerto" 4x6        (3 min)           │
│ ├─ Agrega "Leg Press" 3x10         (3 min)           │
│ ├─ Agrega "Extensión Piernas" 3x12 (3 min)           │
│ └─ Agrega "Curl Femoral" 3x12      (3 min)           │
│    Subtotal: 17 minutos para UN día                  │
│                                                        │
│ Martes, Miércoles, Jueves, Viernes...               │
│ REPITE EL PROCESO: 17 min × 4 = 68 minutos           │
│                                                        │
│ Total: 85 minutos (¡sin contar errores!)             │
└────────────────────────────────────────────────────────┘

Semana 2:
┌────────────────────────────────────────────────────────┐
│ Coach: Necesito planificar nuevamente                 │
│                                                        │
│ ❌ Repite EXACTAMENTE el mismo trabajo              │
│ ❌ 85 minutos OTRA VEZ                              │
│ ❌ Riesgo de inconsistencias (olvidar ejercicios)   │
│ ❌ Sin control de cambios (qué cambió? cuándo?)     │
└────────────────────────────────────────────────────────┘

Semana 52 (fin de año):
│ Total horas gastadas: 85 × 50 semanas = 70 HORAS ⚠️
```

### 🟢 DESPUÉS: Workflow Con Rutinas

```
SETUP (Primera vez - 1 vez):
┌────────────────────────────────────────────────────────┐
│ Coach: Voy a crear mis rutinas estándar               │
│                                                        │
│ 30 minutos después:                                   │
│                                                        │
│ Rutina 1: "Circuito Piernas"                         │
│ ├─ Sentadilla 4x8                                     │
│ ├─ Peso Muerto 4x6                                    │
│ ├─ Leg Press 3x10                                     │
│ ├─ Extensión Piernas 3x12                            │
│ ├─ Curl Femoral 3x12                                 │
│ └─ Marca como Template ✅                             │
│                                                        │
│ Rutina 2: "Técnica Hockey"    (5 min)                │
│ Rutina 3: "Recuperación"      (5 min)                │
│                                                        │
│ Total Setup: 30 minutos (solo ESTA VEZ)              │
└────────────────────────────────────────────────────────┘

Semana 1 (DESDE AHORA EN ADELANTE):
┌────────────────────────────────────────────────────────┐
│ Coach: Voy a planificar                                │
│                                                        │
│ 5 minutos después:                                    │
│                                                        │
│ Planificador de Semana:                              │
│ ├─ Lunes:     [Circuito Piernas]    10 seg ✓        │
│ ├─ Martes:    [Técnica Hockey]      10 seg ✓         │
│ ├─ Miércoles: [Circuito Piernas]    10 seg ✓         │
│ ├─ Jueves:    [Recuperación]        10 seg ✓         │
│ └─ [GUARDAR]                        20 seg ✓         │
│                                                        │
│ ✅ AUTOMÁTICO: Sistema crea todos los Workouts      │
│ ✅ AUTOMÁTICO: Sistema copia todos los Ejercicios   │
│ ✅ Total: 5 minutos                                  │
└────────────────────────────────────────────────────────┘

Semana 2-52:
┌────────────────────────────────────────────────────────┐
│ REPITE EL MISMO PROCESO: 5 minutos cada semana       │
│                                                        │
│ Total horas gastadas: 5 × 50 semanas = 4.1 HORAS   │
│                                                        │
│ 🎉 AHORRO: 70 - 4.1 = 65.9 HORAS/AÑO              │
└────────────────────────────────────────────────────────┘
```

---

## 4️⃣ Diagrama de Permisos

```
┌─────────────────────────────────────────────────────┐
│                  PERMISOS DE RUTINAS                 │
└─────────────────────────────────────────────────────┘

                    VIEWER
                      │
                      └─ Ver rutinas del equipo
                         (GET /api/routines)
                         
                    COACH
                      │
                      ├─ Ver rutinas ✓
                      ├─ Crear rutinas propias ✓
                      ├─ Editar rutinas propias ✓
                      ├─ Eliminar rutinas propias ✓
                      ├─ Usar rutinas ✓
                      ├─ Clonar rutinas ✓
                      └─ ❌ Editar rutinas de otros coaches
                      
                    ADMIN
                      │
                      ├─ Ver todas las rutinas ✓
                      ├─ Crear rutinas ✓
                      ├─ Editar TODAS las rutinas ✓
                      ├─ Eliminar cualquier rutina ✓
                      ├─ Usar rutinas ✓
                      ├─ Clonar rutinas ✓
                      └─ Gestionar permisos ✓
```

---

## 5️⃣ Ciclo de Vida de una Rutina

```
┌─────────────┐
│  Creada     │◄─── POST /api/routines
│  isActive: true
│  usageCount: 0
└──────┬──────┘
       │
       ├─ [Opción 1: Se usa en Workouts]
       │                    ↓
       │         ┌──────────────────────┐
       │         │ POST /routines/id/use│
       │         │ usageCount++         │
       │         │ lastUsedAt = now()   │
       │         └──────────────────────┘
       │                    ↓
       │         ┌──────────────────────┐
       │         │  En Uso              │
       │         │  (30-50 veces/año)   │
       │         └──────────────────────┘
       │                    ↓
       │         Puede editarse (PATCH)
       │
       ├─ [Opción 2: Se clona]
       │                    ↓
       │         ┌──────────────────────┐
       │         │ POST /routines/id/   │
       │         │ clone                │
       │         │ Crea copia exacta    │
       │         └──────────────────────┘
       │
       └─ [Opción 3: Se desactiva]
                            ↓
                 ┌──────────────────────┐
                 │ Inactiva             │
                 │ isActive: false      │
                 │ (no aparece en lists)│
                 │ pero conserva datos  │
                 └──────────────────────┘
                            ↓
                 ┌──────────────────────┐
                 │ DELETE /routines/id  │
                 │ Eliminada (si admin) │
                 └──────────────────────┘
```

---

## 6️⃣ Flujo de Datos: Crear Routine

```
Usuario (Coach)
      │
      └─→ POST /api/routines
           ├─ name: "Circuito Piernas"
           ├─ teamId: "team-123"
           ├─ difficulty: "intermediate"
           ├─ duration: 60
           └─ exercises: [
                { exerciseId: "ex-1", sets: 4, reps: 8 },
                { exerciseId: "ex-2", sets: 4, reps: 6 }
              ]
           │
           └─→ routineController.createRoutine()
                │
                ├─ Valida entrada (Zod)
                ├─ Verifica permisos (Solo coach del equipo)
                ├─ Crea registro Routine en DB
                ├─ Crea N registros RoutineExercise en DB
                ├─ Retorna rutina creada
                │
                └─→ RESPONSE 201 Created
                    ├─ id: "routine-123"
                    ├─ name: "Circuito Piernas"
                    ├─ exercises: [ ... ]
                    ├─ createdAt: "2026-07-09T10:00:00Z"
                    └─ usageCount: 0
                    
Usuario recibe respuesta ✓
```

---

## 7️⃣ Estimación de Carga en Base de Datos

### Consultaas Típicas por Mes
```
GET /api/routines              → 200-300 veces (coaches checando)
GET /api/routines/:id          → 50-100 veces (ver detalles)
POST /api/routines             → 1-2 veces (crear nuevas)
PATCH /api/routines/:id        → 5-10 veces (ediciones)
POST /api/routines/:id/use     → 100-150 veces (crear workouts)
POST /api/routines/:id/clone   → 2-5 veces (copiar)

TOTAL: 358-567 consultas/mes
Promedio: ~15 consultas/día

Performance esperada:
- READ: < 50ms (con índices)
- POST: < 100ms (inserción simple)
- /use: < 300ms (copia de datos)
```

---

**Documento**: ROUTINES_DIAGRAMS.md
**Propósito**: Visualizaciones técnicas de la feature
**Versión**: 1.0.0

