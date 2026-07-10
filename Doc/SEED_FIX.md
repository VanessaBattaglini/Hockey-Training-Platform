# 🐛 Fix: Seed Script Idempotent

## Problema

Al ejecutar `npm run seed` por segunda vez, daba error:
```
SequelizeUniqueConstraintError: email must be unique
duplicate key value violates unique constraint "users_email_key"
```

## Causa

El seed intentaba crear datos que ya existían en la BD. Como la tabla `users` tiene una constraint `UNIQUE` en el campo `email`, el segundo intento fallaba.

## Solución

Se modificó `src/utils/seed.ts` para que el script sea **idempotent** (pueda ejecutarse múltiples veces sin errores):

### Cambios Implementados

1. **Verificar existencia antes de crear**
   ```typescript
   // Antes
   const coach = await User.create({...})  // Error si existe

   // Después
   let coach = await User.findOne({ where: { email: 'coach.principal@hockey.com' } })
   if (!coach) {
     coach = await User.create({...})
   }
   ```

2. **Aplicado a todos los modelos**
   - User (Coach)
   - Team
   - Players
   - Goals
   - Exercises
   - WeeklyPlan
   - Workouts
   - WorkoutExercise

3. **Mensajes informativos**
   - ✅ Creado nuevo
   - ℹ️ Ya existe
   - Contador de items

## Resultado

Ahora el seed puede ejecutarse múltiples veces:

```bash
$ npm run seed
🌱 Starting database seed...
📊 Syncing database...
✅ Database synced
ℹ️  Coach already exists: coach.principal@hockey.com
ℹ️  Team already exists: Hockey Club Rojo
ℹ️  Team already has 3 players
✅ Goals created/verified
✅ Exercises created/verified: 6
ℹ️  Weekly Plan already exists
✅ Workouts created/verified: 3
✅ Workout exercises assigned/verified
🎉 Database seed completed successfully!
```

## Beneficios

✅ Seed es seguro ejecutar múltiples veces
✅ No crea duplicados
✅ Mejor para desarrollo local
✅ Facilita el testing
✅ Produción-ready

## Testing

Verificado que:
- ✅ Primer run: Crea todos los datos
- ✅ Segundo run: Detecta datos existentes y no los duplica
- ✅ Auth endpoints: Siguen funcionando
- ✅ Base de datos: Consistente

---

Fecha: Julio 10, 2026
