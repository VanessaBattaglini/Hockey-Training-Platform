# Hockey Training Platform - ETAPA 1

Proyecto básico desde cero. Empezamos con lo mínimo e instalamos según necesitemos.

## 🚀 Quick Start

### Backend

```bash
cd backend
npm install
npm run dev
```

Deberás ver:
```
🚀 Server running on port 5000
📊 API available at http://localhost:5000
```

### Frontend

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

## 📋 Estructura

```
Hockey-Training-Platform/
├── backend/          ← API Express
│   ├── server.js     ← Servidor
│   ├── .env         ← Configuración
│   └── package.json
└── frontend/        ← React (próximos pasos)
    └── package.json
```

## 🔌 Testing API

```bash
curl http://localhost:5000/api/health
```

Deberías ver:
```json
{"status":"OK","message":"Backend funcionando"}
```

## 📝 Próximos Pasos

1. ✅ Backend básico funcionando
2. Frontend básico
3. Conexión a PostgreSQL
4. Autenticación
5. CRUD de jugadores
