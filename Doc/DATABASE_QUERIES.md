# 🗄️ Database Queries Reference

Conectar a PostgreSQL:
```bash
psql -U postgres -d hockey_training
```

---

## 📊 Useful Queries

### Users Management

**Ver todos los usuarios**
```sql
SELECT id, email, "firstName", "lastName", role, "createdAt" FROM users;
```

**Ver usuarios por rol**
```sql
SELECT email, role FROM users WHERE role = 'coach';
```

**Contar usuarios**
```sql
SELECT COUNT(*) as total_users FROM users;
```

**Ver último usuario registrado**
```sql
SELECT * FROM users ORDER BY "createdAt" DESC LIMIT 1;
```

---

### Teams Management

**Ver todos los equipos**
```sql
SELECT id, name, season, "coachId" FROM teams;
```

**Ver equipo con detalles del coach**
```sql
SELECT t.name, t.season, u.email as coach_email, u."firstName", u."lastName"
FROM teams t
JOIN users u ON t."coachId" = u.id;
```

**Contar equipos**
```sql
SELECT COUNT(*) as total_teams FROM teams;
```

---

### Players Management

**Ver todos los jugadores**
```sql
SELECT id, "firstName", "lastName", position, number FROM players;
```

**Ver jugadores con su equipo**
```sql
SELECT p."firstName", p."lastName", p.position, p.number, t.name as team
FROM players p
JOIN teams t ON p."teamId" = t.id
ORDER BY p."firstName";
```

**Ver jugadores por posición**
```sql
SELECT position, COUNT(*) as count
FROM players
GROUP BY position;
```

**Ver datos completos de un jugador**
```sql
SELECT p.id, p."firstName", p."lastName", p.position, p.number, 
       p."dateOfBirth", p.height, p.weight, t.name as team
FROM players p
JOIN teams t ON p."teamId" = t.id
WHERE p."firstName" = 'Luis';
```

---

### Goals Management

**Ver todas las metas**
```sql
SELECT g.id, g.name, g."currentValue", g."targetValue", g.unit, 
       g.status, p."firstName", p."lastName"
FROM goals g
JOIN players p ON g."playerId" = p.id;
```

**Ver metas activas**
```sql
SELECT p."firstName" || ' ' || p."lastName" as player, 
       g.name, g."currentValue", g."targetValue", g.unit
FROM goals g
JOIN players p ON g."playerId" = p.id
WHERE g.status = 'active';
```

**Ver progreso de metas**
```sql
SELECT p."firstName", g.name, 
       ROUND((g."currentValue" / g."targetValue" * 100)::numeric, 2) as progress_percent
FROM goals g
JOIN players p ON g."playerId" = p.id;
```

---

### Weekly Plans

**Ver planes semanales**
```sql
SELECT "weekNumber", "startDate", "endDate", description 
FROM weekly_plans;
```

**Ver plan actual**
```sql
SELECT * FROM weekly_plans 
WHERE "startDate" <= CURRENT_DATE 
AND "endDate" >= CURRENT_DATE;
```

---

### Workouts Management

**Ver todos los entrenamientos**
```sql
SELECT id, name, "dayOfWeek", "startTime", "endTime", "workoutType" 
FROM workouts;
```

**Ver entrenamientos por día**
```sql
SELECT 
  CASE "dayOfWeek" 
    WHEN 0 THEN 'Domingo' 
    WHEN 1 THEN 'Lunes' 
    WHEN 2 THEN 'Martes'
    WHEN 3 THEN 'Miércoles'
    WHEN 4 THEN 'Jueves'
    WHEN 5 THEN 'Viernes'
    WHEN 6 THEN 'Sábado'
  END as day,
  name, "startTime", "endTime"
FROM workouts
ORDER BY "dayOfWeek";
```

**Ver semana de entrenamientos completa**
```sql
SELECT 
  w.name, 
  CASE w."dayOfWeek" WHEN 1 THEN 'Lunes' WHEN 3 THEN 'Miércoles' WHEN 5 THEN 'Viernes' END as day,
  w."startTime", 
  w."endTime"
FROM workouts w
ORDER BY w."dayOfWeek", w."startTime";
```

---

### Exercises Management

**Ver todos los ejercicios**
```sql
SELECT id, name, sets, reps, "restTime" FROM exercises;
```

**Ver ejercicios por grupo muscular**
```sql
SELECT name, "muscleGroups", sets, reps
FROM exercises;
```

---

### Workout-Exercise Assignments

**Ver ejercicios por sesión**
```sql
SELECT w.name as workout, e.name as exercise, we."order", we.sets, we.reps
FROM workout_exercises we
JOIN workouts w ON we."workoutId" = w.id
JOIN exercises e ON we."exerciseId" = e.id
ORDER BY w.name, we."order";
```

**Ver circuito completo**
```sql
SELECT 
  w.name as "Sesión",
  we."order" as "Orden",
  e.name as "Ejercicio",
  we.sets as "Series",
  we.reps as "Reps",
  e."restTime" as "Descanso (seg)"
FROM workout_exercises we
JOIN workouts w ON we."workoutId" = w.id
JOIN exercises e ON we."exerciseId" = e.id
WHERE w.name = 'Circuito de Fuerza'
ORDER BY we."order";
```

---

### Player Metrics

**Ver métricas de un jugador**
```sql
SELECT p."firstName", p."lastName", e.name as exercise, 
       pm.weight, pm.reps, pm.sets, pm."recordedAt"
FROM player_metrics pm
JOIN players p ON pm."playerId" = p.id
JOIN exercises e ON pm."exerciseId" = e.id
ORDER BY pm."recordedAt" DESC;
```

**Ver progreso en un ejercicio**
```sql
SELECT pm."recordedAt", pm.weight, pm.reps
FROM player_metrics pm
WHERE pm.id = '<exercise_id>'
ORDER BY pm."recordedAt" DESC;
```

---

### Player Attendance

**Ver asistencia de jugadores**
```sql
SELECT p."firstName", p."lastName", w.name as workout, pa.status, pa."recordedAt"
FROM player_attendances pa
JOIN players p ON pa."playerId" = p.id
JOIN workouts w ON pa."workoutId" = w.id
ORDER BY pa."recordedAt" DESC;
```

**Ver tasa de asistencia**
```sql
SELECT 
  p."firstName" || ' ' || p."lastName" as player,
  COUNT(CASE WHEN pa.status = 'attended' THEN 1 END) as attended,
  COUNT(pa.id) as total,
  ROUND(COUNT(CASE WHEN pa.status = 'attended' THEN 1 END)::numeric / COUNT(pa.id) * 100, 2) as attendance_percent
FROM player_attendances pa
JOIN players p ON pa."playerId" = p.id
GROUP BY p.id, p."firstName", p."lastName";
```

---

### Complex Queries

**Panel de Control - Resumen del Equipo**
```sql
SELECT 
  t.name as team,
  COUNT(DISTINCT p.id) as players,
  COUNT(DISTINCT w.id) as workouts,
  COUNT(DISTINCT e.id) as exercises,
  COUNT(DISTINCT g.id) as goals
FROM teams t
LEFT JOIN players p ON p."teamId" = t.id
LEFT JOIN workouts w ON w."weeklyPlanId" IN (
  SELECT id FROM weekly_plans WHERE "teamId" = t.id
)
LEFT JOIN workout_exercises we ON we."workoutId" = w.id
LEFT JOIN exercises e ON e.id = we."exerciseId"
LEFT JOIN goals g ON g."playerId" = p.id
GROUP BY t.id, t.name;
```

**Carga de Trabajo por Semana**
```sql
SELECT 
  'Lunes' as dia,
  (SELECT COUNT(*) FROM workouts WHERE "dayOfWeek" = 1) as entrenamientos,
  (SELECT SUM(sets * reps) FROM exercises e 
   JOIN workout_exercises we ON we."exerciseId" = e.id 
   JOIN workouts w ON w.id = we."workoutId" 
   WHERE w."dayOfWeek" = 1) as total_reps
UNION ALL
SELECT 'Miércoles', COUNT(*), SUM(sets * reps)
FROM workouts w
JOIN workout_exercises we ON we."workoutId" = w.id
JOIN exercises e ON e.id = we."exerciseId"
WHERE w."dayOfWeek" = 3
UNION ALL
SELECT 'Viernes', COUNT(*), SUM(sets * reps)
FROM workouts w
JOIN workout_exercises we ON we."workoutId" = w.id
JOIN exercises e ON e.id = we."exerciseId"
WHERE w."dayOfWeek" = 5;
```

**Metas vs Progreso Actual**
```sql
SELECT 
  p."firstName" || ' ' || p."lastName" as jugador,
  g.name as meta,
  g."targetValue" as objetivo,
  g."currentValue" as actual,
  (g."currentValue" / g."targetValue" * 100) as porcentaje,
  CASE 
    WHEN g."currentValue" >= g."targetValue" THEN '✓ Alcanzada'
    ELSE '○ En progreso'
  END as estado
FROM goals g
JOIN players p ON g."playerId" = p.id
WHERE g.status = 'active'
ORDER BY porcentaje DESC;
```

---

## 🛠️ Database Maintenance

**Ver tamaño de la BD**
```sql
SELECT 
  schemaname,
  tablename,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
FROM pg_tables
WHERE schemaname NOT IN ('pg_catalog', 'information_schema')
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
```

**Estadísticas de tablas**
```sql
SELECT 
  schemaname,
  tablename,
  n_live_tup as rows,
  n_dead_tup as dead_rows,
  last_vacuum,
  last_autovacuum
FROM pg_stat_user_tables
ORDER BY n_live_tup DESC;
```

**Ver índices**
```sql
SELECT indexname, tablename FROM pg_indexes WHERE schemaname = 'public';
```

---

## 🔄 Common Operations

### Agregar Nueva Meta a Jugador
```sql
INSERT INTO goals (id, "playerId", name, "targetValue", "currentValue", unit, "dueDate", status, "createdAt", "updatedAt")
VALUES (
  gen_random_uuid(),
  '<player_id>',
  'Nueva Meta',
  100,
  0,
  'kg',
  CURRENT_DATE + INTERVAL '90 days',
  'active',
  CURRENT_TIMESTAMP,
  CURRENT_TIMESTAMP
);
```

### Registrar Asistencia
```sql
INSERT INTO player_attendances (id, "playerId", "workoutId", status, "recordedAt")
VALUES (
  gen_random_uuid(),
  '<player_id>',
  '<workout_id>',
  'attended',
  CURRENT_TIMESTAMP
);
```

### Registrar Métrica
```sql
INSERT INTO player_metrics (id, "playerId", "workoutId", "exerciseId", weight, reps, sets, "recordedAt", "createdAt", "updatedAt")
VALUES (
  gen_random_uuid(),
  '<player_id>',
  '<workout_id>',
  '<exercise_id>',
  50.0,
  10,
  3,
  CURRENT_TIMESTAMP,
  CURRENT_TIMESTAMP,
  CURRENT_TIMESTAMP
);
```

---

## 📈 Analytics Queries

**Ejercicio Más Realizado**
```sql
SELECT e.name, COUNT(we.id) as times_scheduled
FROM exercises e
JOIN workout_exercises we ON we."exerciseId" = e.id
GROUP BY e.id, e.name
ORDER BY COUNT(we.id) DESC LIMIT 1;
```

**Grupo Muscular Más Trabajado**
```sql
SELECT jsonb_array_elements(e."muscleGroups")::text as muscle_group, COUNT(*) as count
FROM exercises e
JOIN workout_exercises we ON we."exerciseId" = e.id
GROUP BY jsonb_array_elements(e."muscleGroups")
ORDER BY COUNT(*) DESC;
```

**Promedio de Ejercicios por Sesión**
```sql
SELECT ROUND(AVG(exercise_count), 2) as avg_exercises_per_workout
FROM (
  SELECT COUNT(*) as exercise_count
  FROM workout_exercises
  GROUP BY "workoutId"
) sub;
```

---

**Tips**: 
- Reemplaza `<player_id>`, `<workout_id>`, etc con valores reales
- Usa `\d` en psql para ver estructura de tablas
- Usa `\timing` para medir rendimiento de queries
- Haz backup regular con `pg_dump`

