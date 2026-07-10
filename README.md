# 🏒 Hockey Training Platform

Plataforma profesional de entrenamiento para hockey patín con seguimiento de métricas, análisis de progreso y gestión de entrenamientos.

**Status**: Fase 2 ✅ | Fase 3 📋 | Production Ready: Alpha 🚀

---

## 📂 Estructura del Proyecto

```
Hockey-Training-Platform/
├── Doc/                    # 📚 Documentación completa
│   ├── INDEX.md           # Índice de documentación
│   ├── QUICK_START.md     # Guía rápida
│   ├── SPEC.md            # Especificación técnica
│   ├── ARCHITECTURE.md    # Arquitectura del sistema
│   ├── README_ES.md       # README en español
│   ├── VERIFICATION_REPORT.md
│   ├── TEST_REPORT.md
│   ├── DATABASE_QUERIES.md
│   └── ... (más documentación)
│
├── backend/               # 🔧 Backend (Express + TypeScript)
│   ├── src/
│   │   ├── models/        # 10 modelos Sequelize
│   │   ├── controllers/   # Auth controller
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # JWT auth middleware
│   │   ├── config/        # Database config
│   │   └── server.ts      # Express entry point
│   ├── test-simple.sh     # Test suite
│   └── package.json
│
└── frontend/              # ⚛️ Frontend (React + Vite)
    ├── src/
    ├── vite.config.ts
    └── package.json
```

---

## 🚀 Quick Start

### 1. Iniciar Backend
```bash
cd backend
npm install
npm run dev
```

### 2. Iniciar Frontend (opcional)
```bash
cd frontend
npm install
npm run dev
```

### 3. Ver Documentación
```bash
# Abre la carpeta Doc/ para ver toda la documentación
# Comienza con: Doc/INDEX.md o Doc/QUICK_START.md
```

---

## 📚 Documentación

**Toda la documentación está en la carpeta `Doc/`**

### Documentos Principales
- **[Doc/INDEX.md](./Doc/INDEX.md)** - 📑 Índice completo de documentación
- **[Doc/QUICK_START.md](./Doc/QUICK_START.md)** - ⚡ Cómo empezar en 5 minutos
- **[Doc/README_ES.md](./Doc/README_ES.md)** - 📖 README completo en español
- **[Doc/SPEC.md](./Doc/SPEC.md)** - 🏗️ Especificación técnica
- **[Doc/ARCHITECTURE.md](./Doc/ARCHITECTURE.md)** - 🏢 Arquitectura del sistema

### Documentos de Verificación
- **[Doc/VERIFICATION_REPORT.md](./Doc/VERIFICATION_REPORT.md)** - ✅ Reporte de verificación
- **[Doc/TEST_REPORT.md](./Doc/TEST_REPORT.md)** - 🧪 Resultados de tests
- **[Doc/DATABASE_QUERIES.md](./Doc/DATABASE_QUERIES.md)** - 🗄️ 50+ queries SQL

### Documentos de Hoja de Ruta
- **[Doc/NEXT_STEPS.md](./Doc/NEXT_STEPS.md)** - 🚀 Fase 3 planificada
- **[Doc/RESUMEN_FASE_2.md](./Doc/RESUMEN_FASE_2.md)** - 📊 Resumen ejecutivo

---

## 🎯 Status Actual

### Fase 2: ✅ COMPLETADA
```
✅ 10 Modelos Sequelize creados
✅ Autenticación JWT implementada
✅ Base de datos sincronizada
✅ Datos de ejemplo cargados
✅ Todos los tests pasando
✅ Documentación completa
```

### Fase 3: 📋 PRÓXIMA
```
[ ] CRUD endpoints para Teams
[ ] CRUD endpoints para Players
[ ] CRUD endpoints para Workouts
[ ] Endpoints de Métricas
[ ] Endpoints de Analytics
```

---

## 🔑 Credenciales de Prueba

```
Email:    coach.principal@hockey.com
Password: CoachPassword123!
```

---

## 🧪 Testing

### Suite de Tests Simple
```bash
cd backend
./test-simple.sh
```

### Suite de Tests Completa
```bash
cd backend
./test-complete.sh
```

---

## 📊 Estadísticas del Proyecto

| Métrica | Cantidad |
|---------|----------|
| Modelos Sequelize | 10 |
| Tablas de BD | 10 |
| Relaciones | 13 |
| Endpoints API | 3 |
| Archivos de Documentación | 14 |
| Líneas de Código | 3000+ |
| Tests Passing | 27/27 ✅ |

---

## 💾 Comandos Útiles

```bash
# Backend
cd backend
npm run dev              # Inicia servidor
npm run build            # Compila TypeScript
npm run seed             # Carga datos de ejemplo
./test-simple.sh         # Ejecuta tests

# Database
psql -U postgres -d hockey_training  # Conectar a BD

# Frontend
cd frontend
npm run dev              # Inicia dev server
npm run build            # Build para producción
```

---

## 🔐 Security

✅ Contraseñas hasheadas con bcryptjs (10 salts)
✅ JWT tokens con expiración de 7 días
✅ CORS configurado
✅ Helmet para headers de seguridad
✅ Validación de entrada de datos
✅ Protección contra SQL injection

---

## 🚀 Ready for Production?

**Status**: Alpha ✅

La aplicación está lista para:
- ✅ Ambiente de desarrollo
- ✅ Testing
- ✅ Próxima fase de desarrollo
- ⚠️ Producción (necesita configuración adicional)

---

## 📞 Información de Contacto

Para preguntas o sugerencias sobre el proyecto, revisa la documentación en la carpeta `Doc/`.

---

## 📄 Licencia

MIT License - Libre para uso personal y comercial

---

**Última Actualización**: Julio 10, 2026
**Versión**: 1.0.0-alpha
**Status**: ✅ FASE 2 COMPLETADA

Comienza leyendo: **[Doc/INDEX.md](./Doc/INDEX.md)**
