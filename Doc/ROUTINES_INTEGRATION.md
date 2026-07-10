# 🔗 Rutinas - Integración con Sistema Existente

**Estado**: Arquitectura / Diseño
**Versión**: 1.0.0-draft

---

## 📊 Diagrama de Relaciones Actuales vs Futuras

### Estado Actual (Fase 2 - 10 Modelos)
```
User (Coach)
  ├── Team
  │    ├── Player
  │    │    ├── Goal
  │    │    ├── PlayerMetric
  │    │    └── PlayerAttendance
  │    │
  │    └── WeeklyPlan
  │         └── Workout
  │              └── WorkoutExercise → Exercise
  │
  └── [Crea Workouts directamente]
```

### Estado Futuro (Fase 3 + Routines - 12 Modelos)
```
User (Coach)
  ├── Team
  │    ├── Player
  │    │    ├── Goal
  │    │    ├── PlayerMetric
  │    │    └── PlayerAttendance
  │    │
  │    ├── Routine ← NUEVA
  │    │    └── RoutineExercise → Exercise
  │    │         (Define estructura reutilizable)
  │    │
  │    └── WeeklyPlan
  │         └── Workout
  │              ├── WorkoutExercise → Exercise
  │              └── routineId (referencia a Routine) ← NUEVO
  │                   (Indica de dónde vino)
  │
  └── [Crea Workouts desde Routines]
```

---

## 🔄 Flujo de Datos

### Workflow Actual (Fase 2)
```
Coach → Crea WeeklyPlan
      → Para cada día, crea Workout
      → Para cada Workout, agrega WorkoutExercises
      → (Mucho trabajo manual)
```

### Workflow Futuro (Con Routines)
```
Coach → Crea Routine (una sola vez)
      → Marca como Template
      → Cada semana:
         1. Crea WeeklyPlan
         2. Selecciona Routine para cada día
         3. Sistema crea Workouts + WorkoutExercises automáticamente
         4. (Mucho menos trabajo)
```

---

## 🔌 Cambios en Modelos Existentes

### 1. Modelo: Workout (Actualización Menor)

**Cambios**:
- Agregar campo: `routineId?: UUID` (nullable FK → Routine)
- Agregar campo: `createdFromRoutineId?: UUID` (auditoría, nullable)

**SQL**:
```sql
ALTER TABLE workouts ADD COLUMN routine_id UUID REFERENCES routines(id) ON DELETE SET NULL;
CREATE INDEX idx_workouts_routine_id ON workouts(routine_id);
```

**Typeorm**:
```typescript
@Column({ type: 'uuid', nullable: true })
routineId?: UUID;

@ManyToOne(() => Routine, (routine) => routine.workouts)
@JoinColumn({ name: 'routine_id' })
routine?: Routine;
```

### 2. Modelo: Exercise (Sin cambios)
- Sigue siendo una librería de ejercicios disponibles
- Las Routines los referencian
- Los Workouts también los referencian

---

## 📋 Modelo Nuevo Detallado

### Routine.ts
```typescript
import { DataTypes, Model, UUID } from 'sequelize';

interface RoutineAttributes {
  id: UUID;
  name: string;
  description: string;
  teamId: UUID;
  coachId: UUID;
  workoutType: 'circuit' | 'class' | 'individual';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number;           // minutos
  targetAudience: string[];   // JSON array
  season?: string;
  isTemplate: boolean;
  isActive: boolean;
  usageCount: number;
  lastUsedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

class Routine extends Model<RoutineAttributes> implements RoutineAttributes {
  public id!: UUID;
  public name!: string;
  public description!: string;
  public teamId!: UUID;
  public coachId!: UUID;
  public workoutType!: 'circuit' | 'class' | 'individual';
  public difficulty!: 'beginner' | 'intermediate' | 'advanced';
  public duration!: number;
  public targetAudience!: string[];
  public season?: string;
  public isTemplate!: boolean;
  public isActive!: boolean;
  public usageCount!: number;
  public lastUsedAt?: Date;
  public createdAt!: Date;
  public updatedAt!: Date;
}

export default (sequelize) => {
  Routine.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { len: [3, 255] },
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      teamId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: { model: 'teams', key: 'id' },
      },
      coachId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: { model: 'users', key: 'id' },
      },
      workoutType: {
        type: DataTypes.ENUM('circuit', 'class', 'individual'),
        allowNull: false,
      },
      difficulty: {
        type: DataTypes.ENUM('beginner', 'intermediate', 'advanced'),
        allowNull: false,
      },
      duration: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: { min: 5, max: 300 },
      },
      targetAudience: {
        type: DataTypes.JSONB,
        allowNull: false,
        defaultValue: [],
      },
      season: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      isTemplate: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      usageCount: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      lastUsedAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    { sequelize, tableName: 'routines', timestamps: true }
  );

  return Routine;
};
```

### RoutineExercise.ts
```typescript
import { DataTypes, Model, UUID } from 'sequelize';

interface RoutineExerciseAttributes {
  id: UUID;
  routineId: UUID;
  exerciseId: UUID;
  order: number;
  sets: number;
  reps?: number;
  weightKg?: number;
  durationSeconds?: number;
  restSeconds: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

class RoutineExercise extends Model<RoutineExerciseAttributes> 
  implements RoutineExerciseAttributes {
  public id!: UUID;
  public routineId!: UUID;
  public exerciseId!: UUID;
  public order!: number;
  public sets!: number;
  public reps?: number;
  public weightKg?: number;
  public durationSeconds?: number;
  public restSeconds!: number;
  public notes?: string;
  public createdAt!: Date;
  public updatedAt!: Date;
}

export default (sequelize) => {
  RoutineExercise.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      routineId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: { model: 'routines', key: 'id' },
      },
      exerciseId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: { model: 'exercises', key: 'id' },
      },
      order: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: { min: 1 },
      },
      sets: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: { min: 1, max: 10 },
      },
      reps: {
        type: DataTypes.INTEGER,
        allowNull: true,
        validate: { min: 1, max: 100 },
      },
      weightKg: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      durationSeconds: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      restSeconds: {
        type: DataTypes.INTEGER,
        defaultValue: 60,
      },
      notes: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    { sequelize, tableName: 'routine_exercises', timestamps: true }
  );

  return RoutineExercise;
};
```

---

## 🔌 Actualizaciones a Relaciones en index.ts

```typescript
// models/index.ts

// Nuevas relaciones para Routine
Routine.belongsTo(Team, { foreignKey: 'teamId' });
Team.hasMany(Routine, { foreignKey: 'teamId' });

Routine.belongsTo(User, { 
  as: 'coach', 
  foreignKey: 'coachId' 
});
User.hasMany(Routine, { 
  as: 'routines', 
  foreignKey: 'coachId' 
});

// Relación Routine ↔ RoutineExercise
Routine.hasMany(RoutineExercise, { foreignKey: 'routineId' });
RoutineExercise.belongsTo(Routine, { foreignKey: 'routineId' });

RoutineExercise.belongsTo(Exercise, { foreignKey: 'exerciseId' });
Exercise.hasMany(RoutineExercise, { foreignKey: 'exerciseId' });

// Actualizar Workout para referenciar Routine (opcional)
Workout.belongsTo(Routine, { 
  foreignKey: 'routineId',
  allowNull: true 
});
Routine.hasMany(Workout, { foreignKey: 'routineId' });
```

---

## 💻 Controlador: routineController.ts


### Funciones Principales

```typescript
// GET /api/routines
export const getRoutines = async (req, res) => {
  try {
    const { teamId, isTemplate, difficulty, page = 1, limit = 10 } = req.query;
    
    const where = { teamId, isActive: true };
    if (isTemplate) where.isTemplate = isTemplate === 'true';
    if (difficulty) where.difficulty = difficulty;

    const routines = await Routine.findAndCountAll({
      where,
      include: [
        {
          model: RoutineExercise,
          include: [{ model: Exercise, attributes: ['name', 'muscleGroups'] }],
          separate: true,
          order: [['order', 'ASC']],
        },
      ],
      offset: (page - 1) * limit,
      limit,
      order: [['createdAt', 'DESC']],
    });

    res.json({
      success: true,
      data: routines.rows,
      pagination: { total: routines.count, page, limit },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/routines/:id/use
export const useRoutine = async (req, res) => {
  try {
    const { id } = req.params;
    const { weeklyPlanId, dayOfWeek, startTime, endTime } = req.body;
    const coachId = req.user.id;

    // 1. Obtener routine con sus ejercicios
    const routine = await Routine.findByPk(id, {
      include: [RoutineExercise],
    });

    if (!routine) {
      return res.status(404).json({ message: 'Routine not found' });
    }

    // 2. Crear nuevo workout
    const workout = await Workout.create({
      weeklyPlanId,
      name: routine.name,
      dayOfWeek,
      startTime,
      endTime,
      workoutType: routine.workoutType,
      routineId: id, // Referencia a la routine
    });

    // 3. Copiar ejercicios de la routine al workout
    const workoutExercises = routine.routineExercises.map((re) => ({
      workoutId: workout.id,
      exerciseId: re.exerciseId,
      order: re.order,
      sets: re.sets,
      reps: re.reps,
      weightKg: re.weightKg,
      restSeconds: re.restSeconds,
    }));

    await WorkoutExercise.bulkCreate(workoutExercises);

    // 4. Actualizar estadísticas de routine
    await routine.update({
      usageCount: routine.usageCount + 1,
      lastUsedAt: new Date(),
    });

    res.status(201).json({
      success: true,
      data: { workoutId: workout.id },
      message: `Routine "${routine.name}" used successfully`,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/routines/:id/clone
export const cloneRoutine = async (req, res) => {
  try {
    const { id } = req.params;
    const { newName } = req.body;

    const original = await Routine.findByPk(id, {
      include: [RoutineExercise],
    });

    if (!original) {
      return res.status(404).json({ message: 'Routine not found' });
    }

    // Crear copia
    const cloned = await Routine.create({
      name: newName || `${original.name} (Copia)`,
      description: original.description,
      teamId: original.teamId,
      coachId: original.coachId,
      workoutType: original.workoutType,
      difficulty: original.difficulty,
      duration: original.duration,
      targetAudience: original.targetAudience,
      isTemplate: original.isTemplate,
      isActive: true,
      usageCount: 0,
    });

    // Copiar ejercicios
    const exercises = original.routineExercises.map((re) => ({
      routineId: cloned.id,
      exerciseId: re.exerciseId,
      order: re.order,
      sets: re.sets,
      reps: re.reps,
      weightKg: re.weightKg,
      durationSeconds: re.durationSeconds,
      restSeconds: re.restSeconds,
      notes: re.notes,
    }));

    await RoutineExercise.bulkCreate(exercises);

    res.status(201).json({
      success: true,
      data: cloned,
      message: `Routine cloned as "${cloned.name}"`,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
```

---

## 🛣️ Rutas: routineRoutes.ts

```typescript
import express from 'express';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/authorization';
import * as routineController from '../controllers/routineController';

const router = express.Router();

// Todos (GET)
router.get('/', authenticate, routineController.getRoutines);
router.get('/:id', authenticate, routineController.getRoutine);
router.get('/team/:teamId/templates', authenticate, routineController.getTeamTemplates);

// Coach/Admin (POST, PATCH, DELETE)
router.post('/', authenticate, authorize(['coach', 'admin']), routineController.createRoutine);
router.patch('/:id', authenticate, authorize(['coach', 'admin']), routineController.updateRoutine);
router.delete('/:id', authenticate, authorize(['coach', 'admin']), routineController.deleteRoutine);

// Acciones especiales
router.post('/:id/use', authenticate, authorize(['coach', 'admin']), routineController.useRoutine);
router.post('/:id/clone', authenticate, authorize(['coach', 'admin']), routineController.cloneRoutine);

export default router;
```

---

## ✅ Comparación: Antes vs Después

### Antes (Sin Routines) - Crear Semana de Entrenamientos
```
Tiempo: ~45 minutos por semana

1. Crea WeeklyPlan (2 min)
2. Día 1 - Crea Workout (2 min)
   - Agrega 6 ejercicios uno por uno (12 min)
3. Día 2 - Repite proceso (15 min)
4. Día 3 - Repite proceso (15 min)
   Total: 45 minutos
```

### Después (Con Routines) - Crear Semana de Entrenamientos
```
Tiempo: ~5 minutos por semana (después de crear rutinas una vez)

Configuración inicial:
1. Coach crea 3 Routines estándar (30 min - una sola vez)
2. Las marca como Templates (1 min)

Cada semana:
1. Crea WeeklyPlan (2 min)
2. Selecciona Routine para Día 1 (10 seg)
3. Selecciona Routine para Día 2 (10 seg)
4. Selecciona Routine para Día 3 (10 seg)
   Total: ~3 minutos por semana
   Ahorro: 42 minutos/semana = 30+ horas/año
```

---

## 📊 Impacto en Rendimiento

| Operación | Antes | Después | Cambio |
|-----------|-------|---------|--------|
| Crear Workout | 5-10 min | 10 seg | -97% |
| Planificar Semana | 45 min | 5 min | -89% |
| Modificar Estructura | Imposible | 1 min | Nueva |
| Reutilizar | Manual | Automático | Nueva |
| Análisis de Patrones | Manual | Automático | Nueva |

---

## 🔐 Autorización

### Middleware de Autorización

```typescript
export const authorize = (roles: string[]) => {
  return async (req, res, next) => {
    try {
      const user = req.user;
      
      if (!roles.includes(user.role)) {
        return res.status(403).json({ message: 'Unauthorized' });
      }

      // Si es coach, solo puede editar sus propias rutinas
      if (user.role === 'coach' && req.method !== 'GET') {
        const routineId = req.params.id;
        const routine = await Routine.findByPk(routineId);
        
        if (routine.coachId !== user.id) {
          return res.status(403).json({ message: 'Can only edit own routines' });
        }
      }

      next();
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };
};
```

---

## 🧪 Casos de Prueba

### Test 1: Crear y Usar Routine
```javascript
test('Create routine and use it to generate workout', async () => {
  const routine = await Routine.create({
    name: 'Test Routine',
    teamId: 'team-1',
    coachId: 'coach-1',
    workoutType: 'circuit',
    difficulty: 'beginner',
    duration: 60,
  });

  await RoutineExercise.create({
    routineId: routine.id,
    exerciseId: 'ex-1',
    order: 1,
    sets: 3,
    reps: 10,
  });

  const response = await POST('/routines/use', {
    weeklyPlanId: 'week-1',
    dayOfWeek: 1,
  });

  expect(response.status).toBe(201);
  expect(response.data.workoutId).toBeDefined();
  expect(routine.usageCount).toBe(1);
});
```

### Test 2: Autorización
```javascript
test('Coach cannot edit other coaches routines', async () => {
  const routine = await Routine.create({
    coachId: 'coach-2',
    // ...
  });

  const response = await PATCH(`/routines/${routine.id}`, {
    name: 'Hacked',
  }, { userId: 'coach-1' });

  expect(response.status).toBe(403);
});
```

---

## 📈 Métricas de Éxito

- ✅ 90% reducción en tiempo de planificación
- ✅ 100% reproducibilidad de entrenamientos
- ✅ < 100ms en listado de rutinas
- ✅ < 300ms al usar una rutina
- ✅ 0 pérdida de datos históricos
- ✅ 100% cobertura de tests

---

**Documento creado**: Julio 9, 2026
**Versión**: 1.0.0-draft
**Listo para implementación**: Sprint 1

