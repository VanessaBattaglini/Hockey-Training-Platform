# ⚡ Quick Start - Hockey Training Platform

## 🚀 5 Minutos para Empezar

### Paso 1: Verificar que el servidor está corriendo
```bash
curl http://localhost:3000/api/health
```

Deberías ver:
```json
{
  "status": "OK",
  "message": "Backend funcionando con TypeScript",
  "timestamp": "2026-07-10T...",
  "database": "Connected"
}
```

### Paso 2: Login con credenciales de prueba
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"coach.principal@hockey.com","password":"CoachPassword123!"}'
```

Respuesta:
```json
{
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": {
    "id": "...",
    "email": "coach.principal@hockey.com",
    "firstName": "Carlos",
    "lastName": "Rodríguez",
    "role": "coach"
  }
}
```

### Paso 3: Copiar el token
```
token = "eyJhbGc..."
```

### Paso 4: Acceder a datos protegidos
```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer eyJhbGc..."
```

---

## 📊 Database Playground

### Ver datos en PostgreSQL
```bash
# Conectar a BD
psql -U postgres -d hockey_training

# Ver tablas
\dt

# Ver usuarios
SELECT id, email, "firstName", "lastName", role FROM users;

# Ver equipos
SELECT id, name, season FROM teams;

# Ver jugadores
SELECT id, "firstName", "lastName", position, number FROM players;

# Ver ejercicios
SELECT id, name, "muscleGroups", sets, reps FROM exercises;

# Ver entrenamientos
SELECT id, name, "dayOfWeek", "workoutType" FROM workouts;
```

---

## 🧪 Test Scripts

### Ejecutar suite de auth
```bash
cd backend
./test-auth.sh
```

Corre 5 scenarios:
1. Register new coach
2. Login with valid credentials
3. Get current user (with token)
4. Try login with wrong password
5. Try access /me without token

---

## 📝 Crear Nueva Cuenta

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"newcoach@hockey.com","password":"SecurePass123!","firstName":"Miguel","lastName":"Santos","role":"coach"}'
```

---

## 🛑 Detener Servidor

Si necesitas detener el servidor:
```bash
# En la terminal donde corre npm run dev
Presiona: CTRL + C
```

---

## 🔄 Reiniciar Servidor

```bash
cd backend
npm run dev
```

---

## 🌱 Resetear Base de Datos

```bash
# 1. Eliminar todas las tablas
psql -U postgres -d hockey_training -c "DROP TABLE IF EXISTS player_attendances CASCADE; DROP TABLE IF EXISTS player_metrics CASCADE; DROP TABLE IF EXISTS workout_exercises CASCADE; DROP TABLE IF EXISTS workouts CASCADE; DROP TABLE IF EXISTS weekly_plans CASCADE; DROP TABLE IF EXISTS goals CASCADE; DROP TABLE IF EXISTS players CASCADE; DROP TABLE IF EXISTS teams CASCADE; DROP TABLE IF EXISTS users CASCADE;"

# 2. Ejecutar seed para recrear datos
cd backend
npm run seed
```

---

## 📚 Documentación Completa

- **SPEC.md** - Especificación técnica completa
- **ARCHITECTURE.md** - Arquitectura del sistema
- **PHASE_2_COMPLETE.md** - Detalles de Fase 2
- **NEXT_STEPS.md** - Hoja de ruta Fase 3
- **README_ES.md** - README en español

---

## 🔐 Credenciales Disponibles

### Cuenta de Prueba (Pre-seeded)
- Email: coach.principal@hockey.com
- Password: CoachPassword123!
- Role: coach
- Team: Hockey Club Rojo
- Players: 3 jugadores
- Workouts: 3 por semana

### Datos de Prueba Incluidos
- Ejercicios: 6 (Squats, Push-ups, Burpees, Planks, etc)
- Entrenamientos: 3 por semana
  - Lunes: Circuito de Fuerza
  - Miércoles: Cardio
  - Viernes: Tren Superior
- Metas: 3 (una por jugador)

---

## 🛠️ Troubleshooting

### Error: "Failed to connect to localhost:3000"
→ El servidor no está corriendo. Ejecuta `npm run dev` en la carpeta backend

### Error: "Database connection failed"
→ PostgreSQL no está corriendo. Ejecuta `brew services start postgresql@18`

### Error: "Invalid credentials"
→ Verifica el email y password. Usa: coach.principal@hockey.com / CoachPassword123!

### Error: "Token expired"
→ Tokens expiran en 7 días. Haz login de nuevo

---

## ⏱️ Próximos 30 Minutos

1. **(5 min)** - Familiarizarte con endpoints actuales
2. **(10 min)** - Explorar datos en PostgreSQL
3. **(15 min)** - Revisar código en `backend/src`

---

## 📞 Ayuda

Para problemas:
1. Revisar logs del servidor (npm run dev)
2. Revisar NEXT_STEPS.md para Fase 3
3. Revisar test-auth.sh para ejemplos

---

**Ready to go!** 🚀
