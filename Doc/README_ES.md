# 🏒 Hockey Training Platform

Una plataforma profesional de entrenamiento para hockey patín con seguimiento de métricas, análisis de progreso y gestión de entrenamientos por jugador y equipo.

**Status**: Fase 2 ✅ Completada | Fase 3 📋 Planificada

---

## ✨ Características Principales

### 🎯 Para Entrenadores
- ✅ Crear y gestionar equipos
- ✅ Agregar jugadores al equipo
- ✅ Crear planes de entrenamiento semanales
- ✅ Diseñar circuitos y clases por día
- ✅ Registrar métricas de cada jugador
- ✅ Ver progreso individual y del equipo
- ✅ Asignar metas personales

### 📊 Para Jugadores
- 📋 Ver entrenamientos programados
- 💪 Registrar rendimiento en ejercicios
- 📈 Ver su progreso hacia metas
- 🎯 Seguimiento de asistencia
- 📊 Gráficos de evolución personal

### 📈 Análisis y Reportes
- 📊 Gráficos de progreso por jugador
- 📉 Análisis de grupos musculares trabajados
- 👥 Progreso agregado del equipo
- 📅 Histórico de entrenamientos
- 🎖️ Seguimiento de asistencia

---

## 🏗️ Arquitectura

### Stack Técnico

**Backend**
- Node.js + Express.js
- TypeScript
- PostgreSQL 18
- Sequelize ORM
- JWT Authentication
- Bcryptjs para hashing

**Frontend** (Próximamente)
- React 18
- TypeScript
- Vite
- Tailwind CSS (opcional)
- Recharts para gráficos

---

## 📦 Base de Datos

### 10 Modelos Implementados

1. **User** - Entrenadores/Admins
2. **Team** - Equipos
3. **Player** - Jugadores
4. **Goal** - Metas personales
5. **WeeklyPlan** - Planes semanales
6. **Workout** - Sesiones de entrenamiento
7. **Exercise** - Banco de ejercicios
8. **WorkoutExercise** - Ejercicios en sesiones
9. **PlayerMetric** - Métricas de jugador
10. **PlayerAttendance** - Registro de asistencia

### Relaciones

```
User (1) ──> (M) Team
Team (1) ──> (M) Player
Team (1) ──> (M) WeeklyPlan
WeeklyPlan (1) ──> (M) Workout
Workout (M) ──> (M) Exercise (a través de WorkoutExercise)
Player (1) ──> (M) Goal
Player (1) ──> (M) PlayerMetric
Player (1) ──> (M) PlayerAttendance
```

---

## 🚀 Quick Start

### Requisitos
- Node.js 20.x+
- PostgreSQL 18+
- npm o yarn

### Instalación

```bash
# 1. Clonar o descargar el proyecto
cd Hockey-Training-Platform

# 2. Backend setup
cd backend
npm install

# 3. Configurar variables de entorno
# Copiar .env.example a .env y completar (si es necesario)
cp .env.example .env

# 4. Iniciar servidor
npm run dev

# 5. (Opcional) Llenar BD con datos de ejemplo
npm run seed
```

### Acceder a la API

```
Base URL: http://localhost:3000
```

---

## 🔐 Autenticación

### Endpoints

**Registrar**
```bash
POST /api/auth/register
Content-Type: application/json

{
  "email": "coach@hockey.com",
  "password": "SecurePass123!",
  "firstName": "Juan",
  "lastName": "García",
  "role": "coach"
}
```

**Login**
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "coach@hockey.com",
  "password": "SecurePass123!"
}

Respuesta:
{
  "token": "eyJhbGc...",
  "user": { "id", "email", "firstName", "lastName", "role" }
}
```

**Obtener usuario actual**
```bash
GET /api/auth/me
Authorization: Bearer <token>
```

### Credenciales de Prueba

```
Email: coach.principal@hockey.com
Password: CoachPassword123!
```

---

## 📚 Documentación

- **[SPEC.md](./SPEC.md)** - Especificación completa del proyecto
- **[PHASE_2_COMPLETE.md](./PHASE_2_COMPLETE.md)** - Detalles de Fase 2
- **[NEXT_STEPS.md](./NEXT_STEPS.md)** - Hoja de ruta para Fase 3

---

## 📋 Roadmap

### Fase 1: Base ✅ Completada
- [x] Setup de Backend (Express + TypeScript)
- [x] Setup de Frontend (React + Vite)
- [x] PostgreSQL configurada

### Fase 2: Modelos y Auth ✅ Completada
- [x] 10 Modelos Sequelize
- [x] JWT Authentication
- [x] Endpoints de Auth
- [x] Database Seed

### Fase 3: API CRUD 📋 En Desarrollo
- [ ] Team CRUD
- [ ] Player CRUD
- [ ] Workout CRUD
- [ ] Metrics endpoints
- [ ] Analytics endpoints

### Fase 4: Frontend 🔄 Próxima
- [ ] Componentes base
- [ ] Pages principales
- [ ] Integración con API
- [ ] Dashboard

### Fase 5: Gráficos y Reportes 🔄 Próxima
- [ ] Componentes de gráficos
- [ ] Dashboards de progreso
- [ ] Reportes PDF

---

## 🧪 Testing

### Scripts disponibles

```bash
cd backend

# Desarrollo
npm run dev              # Inicia servidor

# Build
npm run build           # Compila a JavaScript

# Production
npm start               # Ejecuta versión compilada

# Datos
npm run seed            # Llena BD con datos de ejemplo

# Tests
./test-auth.sh         # Suite de tests de autenticación
```

### Testear endpoints con curl

```bash
# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"coach.principal@hockey.com","password":"CoachPassword123!"}'

# Obtener usuario
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer <token>"
```

---

## 📁 Estructura del Proyecto

```
Hockey-Training-Platform/
├── backend/
│   ├── src/
│   │   ├── models/          # Modelos Sequelize
│   │   ├── controllers/     # Lógica de endpoints
│   │   ├── routes/          # Definición de rutas
│   │   ├── middleware/      # Auth, validación
│   │   ├── services/        # Lógica de negocio
│   │   ├── config/          # Configuración
│   │   ├── types/           # TypeScript types
│   │   └── utils/           # Utilities
│   ├── package.json
│   ├── tsconfig.json
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── vite.config.ts
│   ├── package.json
│   └── tsconfig.json
│
├── SPEC.md                  # Especificación
├── PHASE_2_COMPLETE.md      # Fase 2 detalles
├── NEXT_STEPS.md            # Próximos pasos
└── README_ES.md             # Este archivo
```

---

## 🤝 Contribuir

El proyecto está en desarrollo activo. Para agregar features:

1. Crear una rama: `git checkout -b feature/mi-feature`
2. Hacer cambios
3. Commit: `git commit -am 'Agregar feature'`
4. Push: `git push origin feature/mi-feature`

---

## 📧 Contacto

Para preguntas o sugerencias, contactar al equipo de desarrollo.

---

## 📄 Licencia

MIT License - Libre para uso personal y comercial.

---

## 🙏 Agradecimientos

Construido con ❤️ para la comunidad del hockey patín.

---

## 🔗 Links Útiles

- [Express.js Documentation](https://expressjs.com/)
- [Sequelize Documentation](https://sequelize.org/)
- [React Documentation](https://react.dev/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [JWT.io](https://jwt.io/)

---

**Última actualización**: Julio 10, 2026
**Versión**: 1.0.0-alpha
**Status**: En desarrollo

