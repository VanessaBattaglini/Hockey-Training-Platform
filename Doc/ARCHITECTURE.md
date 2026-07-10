# 🏗️ Arquitectura - Hockey Training Platform

## System Overview (Fase 2)

```
┌─────────────────────────────────────────────────────────────┐
│                      CLIENT LAYER (React)                    │
│                   (Development en Fase 4)                    │
└──────────────────────────┬──────────────────────────────────┘
                           │
                    HTTP/REST API
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                    EXPRESS SERVER                            │
│                      (Port 3000)                             │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │                  MIDDLEWARE LAYER                      │ │
│  │  ┌─────────────┬──────────────┬──────────┬──────────┐ │ │
│  │  │   CORS      │   Helmet     │ JSON     │ JWT Auth │ │ │
│  │  │             │              │ Parser   │ Verify   │ │ │
│  │  └─────────────┴──────────────┴──────────┴──────────┘ │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │                  ROUTING LAYER                         │ │
│  │  ┌─────────────────────────────────────────────────┐  │ │
│  │  │        /api/auth → authRoutes                  │  │ │
│  │  │        POST   /register                        │  │ │
│  │  │        POST   /login                           │  │ │
│  │  │        GET    /me (protegido)                  │  │ │
│  │  └─────────────────────────────────────────────────┘  │ │
│  │  (Fase 3: Team, Player, Workout, Metrics routes)     │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │                CONTROLLER LAYER                        │ │
│  │  ┌─────────────────────────────────────────────────┐  │ │
│  │  │  authController                                │  │ │
│  │  │    • registerUser()                            │  │ │
│  │  │    • loginUser()                               │  │ │
│  │  │    • getCurrentUser()                          │  │ │
│  │  └─────────────────────────────────────────────────┘  │ │
│  │  (Fase 3: teamController, playerController, etc)     │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │                 SERVICE LAYER                          │ │
│  │  ┌─────────────────────────────────────────────────┐  │ │
│  │  │  Lógica de negocio (a implementar en Fase 3)   │  │ │
│  │  │    • authService                               │  │ │
│  │  │    • teamService                               │  │ │
│  │  │    • playerService                             │  │ │
│  │  │    • metricsService                            │  │ │
│  │  └─────────────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │                 MODEL LAYER                            │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │              SEQUELIZE ORM                       │ │ │
│  │  │  ┌────────────────────────────────────────────┐ │ │ │
│  │  │  │  User        Team      Player      Goal    │ │ │ │
│  │  │  │  WeeklyPlan  Workout   Exercise   Metrics │ │ │ │
│  │  │  │  WorkoutExercise       PlayerAttendance   │ │ │ │
│  │  │  └────────────────────────────────────────────┘ │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  └────────────────────────────────────────────────────────┘ │
└──────────────────────────┬──────────────────────────────────┘
                           │
                    JDBC / SQL Protocol
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                   POSTGRESQL 18                             │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Database: hockey_training                            │ │
│  │  Tables: 10                                           │ │
│  │  ┌─────────────────────────────────────────────────┐ │ │
│  │  │ users               ← User accounts             │ │ │
│  │  │ teams               ← Teams (Coach → Team)      │ │ │
│  │  │ players             ← Players (Team → Player)   │ │ │
│  │  │ goals               ← Goals (Player → Goal)     │ │ │
│  │  │ weekly_plans        ← Weekly plans (Team)       │ │ │
│  │  │ workouts            ← Workouts (WeeklyPlan)     │ │ │
│  │  │ exercises           ← Exercise library          │ │ │
│  │  │ workout_exercises   ← M-to-M (Workout-Exer)    │ │ │
│  │  │ player_metrics      ← Performance data          │ │ │
│  │  │ player_attendances  ← Attendance records        │ │ │
│  │  └─────────────────────────────────────────────────┘ │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagram (Flujo de Datos)

### Authentication Flow
```
User (Browser/Client)
    │
    ├─→ POST /api/auth/register
    │       │
    │       ├─→ authController.registerUser()
    │       │       │
    │       │       ├─→ Validate input
    │       │       ├─→ Check email exists
    │       │       └─→ User.create() [password hashed by hook]
    │       │
    │       └─→ generateToken(userId, email, role)
    │               │
    │               └─→ jwt.sign() → JWT Token
    │
    ├─→ Store JWT in localStorage
    │
    └─→ Subsequent requests
            │
            ├─→ Authorization: Bearer <token>
            │
            ├─→ verifyToken middleware
            │       │
            │       ├─→ Extract token from header
            │       ├─→ jwt.verify() 
            │       └─→ Set req.userId
            │
            └─→ Controller receives req.userId
```

### Data Creation Flow
```
Coach creates Team
    │
    ├─→ POST /api/teams
    │       │
    │       ├─→ verifyToken (gets req.userId)
    │       │
    │       ├─→ teamController.createTeam()
    │       │       │
    │       │       ├─→ Validate input
    │       │       ├─→ Team.create({
    │       │       │     name, description, coachId: req.userId, season
    │       │       │   })
    │       │       │
    │       │       └─→ Auto-generated fields:
    │       │           • id (UUID)
    │       │           • createdAt (timestamp)
    │       │           • updatedAt (timestamp)
    │       │
    │       └─→ Response: Team data
    │
    └─→ DB Table: teams
            └─→ New row created
```

---

## Entity Relationship Diagram (ERD)

### Relationships
```
┌─────────────┐
│   users     │ (Entrenadores)
│─────────────│
│ id (PK)     │
│ email       │
│ password    │ ← bcrypt
│ firstName   │
│ lastName    │
│ role        │
│ createdAt   │
│ updatedAt   │
└──────┬──────┘
       │ 1
       │
       │ M
┌──────▼──────────┐      ┌──────────────┐
│   teams         │  1   │   players    │
│─────────────────│──────│──────────────│
│ id (PK)         │      │ id (PK)      │
│ name            │      │ teamId (FK)  │
│ coachId (FK) ────  M   │ firstName    │
│ season          │      │ lastName     │
│ createdAt       │      │ position     │
│ updatedAt       │      │ number       │
└──────┬──────────┘      │ dateOfBirth  │
       │                 │ height       │
       │ 1               │ weight       │
       │                 │ createdAt    │
       │ M               │ updatedAt    │
       │                 └──────┬───────┘
       │                        │
       │ M                      │ 1
    ┌──▼──────────────┐        │
    │ weekly_plans    │        │ M
    │─────────────────│        │
    │ id (PK)         │        ├──────────────┐
    │ teamId (FK) ────┘        │              │
    │ weekNumber      │        │    ┌─────────▼────────────┐
    │ startDate       │        │    │ goals               │
    │ endDate         │        │    │─────────────────────│
    │ description     │        │    │ id (PK)             │
    │ createdAt       │        │    │ playerId (FK) ──────┘
    │ updatedAt       │        │    │ name                │
    └────────┬────────┘        │    │ targetValue         │
             │                 │    │ currentValue        │
             │ 1               │    │ unit                │
             │                 │    │ dueDate             │
             │ M               │    │ status              │
    ┌────────▼────────┐        │    │ createdAt           │
    │ workouts        │        │    │ updatedAt           │
    │─────────────────│        │    └─────────────────────┘
    │ id (PK)         │        │
    │ weeklyPlanId─────        │
    │ (FK)            │        │ M
    │ name            │        │
    │ dayOfWeek       │   ┌────▼─────────────────┐
    │ startTime       │   │ player_metrics      │
    │ endTime         │   │─────────────────────│
    │ workoutType     │   │ id (PK)             │
    │ createdAt       │   │ playerId (FK) ──────┘
    │ updatedAt       │   │ workoutId (FK) ────┐
    └────────┬────────┘   │ exerciseId (FK) ──┐│
             │            │ weight            ││
             │ M          │ reps              ││
    ┌────────▼────────────────┐ duration      ││
    │ workout_exercises       │ notes         ││
    │─────────────────────────│ recordedAt    ││
    │ id (PK)                 │ createdAt     ││
    │ workoutId (FK) ──────┐  │ updatedAt     ││
    │ exerciseId (FK) ──┐  │  └───────────────┘│
    │ order             │  │                   │
    │ sets              │  │                   │
    │ reps              │  │                   │
    │ createdAt         │  │ 1                 │
    │ updatedAt         │  │ ┌─────────────────▼────┐
    └────────────────────  │ │ exercises           │
                           │ │─────────────────────│
                           └─│ id (PK)             │
                             │ name                │
                             │ description         │
                             │ muscleGroups (JSON) │
                             │ sets                │
                             │ reps                │
                             │ restTime            │
                             │ videoUrl            │
                             │ createdAt           │
                             │ updatedAt           │
                             └─────────────────────┘
```

---

## Security Architecture

```
Request Flow con Seguridad
    │
    ├─→ Client sends JWT
    │       │
    │       ├─→ verifyToken middleware
    │       │       │
    │       │       ├─→ Extract header Authorization
    │       │       │       │
    │       │       │       └─→ Format: "Bearer <token>"
    │       │       │
    │       │       ├─→ JWT verification
    │       │       │       │
    │       │       │       ├─→ Decode token
    │       │       │       ├─→ Verify signature (secret key)
    │       │       │       └─→ Check expiration
    │       │       │
    │       │       └─→ If valid: req.userId = decoded.userId
    │       │           If invalid: 401 Unauthorized
    │       │
    │       └─→ Controller executes with userId
    │
    └─→ Data returned securely
            │
            └─→ Password never exposed in response
                (toJSON() method removes password field)
```

### Password Security
```
User Password Input
    │
    ├─→ User.create() called
    │       │
    │       └─→ Sequelize hook: beforeCreate
    │               │
    │               ├─→ bcrypt.genSalt(10)
    │               │       └─→ Generate random salt
    │               │
    │               └─→ bcrypt.hash(password, salt)
    │                       │
    │                       └─→ Hash with 10 iterations
    │
    └─→ Hashed password stored in DB
            │
            └─→ Original password never stored
                Comparison: bcrypt.compare(input, hash)
```

---

## Technology Stack Layers

```
┌──────────────────────────────────────────┐
│       PRESENTATION LAYER                 │
│  React 18 + TypeScript + Vite           │
│  (Frontend - Fase 4)                    │
└──────────────────────────────────────────┘
                    │
                HTTP REST API
                    │
┌──────────────────────────────────────────┐
│        API LAYER                         │
│  Express.js + TypeScript                │
│  Port: 3000                             │
│  Middleware: CORS, Helmet, Auth         │
└──────────────────────────────────────────┘
                    │
┌──────────────────────────────────────────┐
│    BUSINESS LOGIC LAYER                  │
│  Controllers + Services                 │
│  Validation (Zod)                       │
│  Authorization checks                   │
└──────────────────────────────────────────┘
                    │
┌──────────────────────────────────────────┐
│      DATA ACCESS LAYER                   │
│  Sequelize ORM                          │
│  Model definitions                      │
│  Relationships/Associations             │
└──────────────────────────────────────────┘
                    │
┌──────────────────────────────────────────┐
│      DATABASE LAYER                      │
│  PostgreSQL 18                          │
│  SQL Queries generated by Sequelize     │
│  10 tables with 13 relationships        │
└──────────────────────────────────────────┘
```

---

## Deployment Architecture (Próximo)

```
┌─────────────────────────────────────────┐
│      CLIENT / CDN (Vercel)              │
│  • React app (compiled)                 │
│  • Static assets                        │
│  • Environment variables                │
└────────────────┬────────────────────────┘
                 │
                 │ HTTPS
                 │
┌────────────────▼─────────────────────────┐
│   API SERVER (Railway / Render / Heroku) │
│  • Express.js server                    │
│  • Node.js runtime                      │
│  • Environment variables                │
│  • PM2 process manager (production)     │
└────────────────┬─────────────────────────┘
                 │
                 │ TCP/IP
                 │
┌────────────────▼─────────────────────────┐
│      DATABASE (AWS RDS / Railway)       │
│  • PostgreSQL 18                        │
│  • Automated backups                    │
│  • SSL/TLS connection                   │
│  • Read replicas (opcional)             │
└──────────────────────────────────────────┘
```

---

## CI/CD Pipeline (Próximo)

```
Developer
    │
    ├─→ git push
    │
    ├─→ GitHub Actions / GitLab CI
    │       │
    │       ├─→ npm install
    │       ├─→ npm run build
    │       ├─→ npm run test (cuando esté)
    │       └─→ ESLint / Type checking
    │
    ├─→ Deploy to staging
    │       │
    │       └─→ Manual testing
    │
    └─→ Deploy to production
            │
            └─→ Zero-downtime deployment
```

---

## Performance Architecture

```
┌─────────────────────────────────────────┐
│      REQUEST OPTIMIZATION               │
│  • Connection pooling (Sequelize)      │
│  • Database indexes on ForeignKeys     │
│  • Query optimization with includes    │
│  • Response compression (gzip)         │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│      CACHING (Próximo)                   │
│  • Redis for sessions                   │
│  • Cache frequent queries               │
│  • Rate limiting                        │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│      MONITORING (Próximo)                │
│  • Logs: Winston / Pino                 │
│  • Metrics: Prometheus                  │
│  • APM: New Relic / DataDog             │
│  • Uptime: StatusPage.io                │
└─────────────────────────────────────────┘
```

---

**Última actualización**: Julio 10, 2026
**Versión de Arquitectura**: 1.0.0-alpha

