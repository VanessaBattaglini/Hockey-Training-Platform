# 🔍 Cómo Verificar que la Aplicación está Funcional

## ✅ La Aplicación Está ACTUALMENTE CORRIENDO

Tu servidor backend está **en línea y operativo** en este momento.

---

## 🌐 URLs para Verificar

### Backend (Express + TypeScript)

**URL**: http://localhost:3000

**Endpoints disponibles**:

1. **Health Check** (Sin autenticación)
   ```
   GET http://localhost:3000/api/health
   ```
   
   **Respuesta esperada**:
   ```json
   {
     "status": "OK",
     "message": "Backend funcionando con TypeScript",
     "timestamp": "2026-07-10T16:32:45.659Z",
     "database": "Connected"
   }
   ```

2. **Login** (Sin autenticación)
   ```
   POST http://localhost:3000/api/auth/login
   Content-Type: application/json
   
   {
     "email": "coach.principal@hockey.com",
     "password": "CoachPassword123!"
   }
   ```

3. **Get Current User** (Requiere token)
   ```
   GET http://localhost:3000/api/auth/me
   Authorization: Bearer <token>
   ```

### Frontend (React + Vite)

**URL**: http://localhost:5173

*Nota: El frontend está configurado pero aún no tiene componentes completos (en desarrollo)*

---

## 🧪 Verificar con Herramientas

### Opción 1: Navegador (Más simple)

1. Abre tu navegador
2. Ve a: **http://localhost:3000/api/health**
3. Deberías ver:
   ```json
   {"status":"OK","message":"Backend funcionando con TypeScript",...}
   ```

### Opción 2: Terminal (Recomendado para tests completos)

```bash
# Test 1: Health Check
curl http://localhost:3000/api/health

# Test 2: Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"coach.principal@hockey.com","password":"CoachPassword123!"}'

# Test 3: Script automatizado
cd ~/Desktop/Hockey-Training-Platform/backend
./test-simple.sh
```

### Opción 3: Postman / Insomnia

1. Descargar Postman o Insomnia
2. Crear request a: `http://localhost:3000/api/health`
3. Hacer GET request
4. Ver respuesta

---

## 📝 Credenciales de Prueba

```
Email:    coach.principal@hockey.com
Password: CoachPassword123!
Role:     coach
```

Con estas credenciales puedes:
- ✅ Hacer login
- ✅ Acceder a rutas protegidas
- ✅ Ver datos del usuario

---

## 📊 Estado Actual del Sistema

### Backend ✅
```
Status: CORRIENDO
URL: http://localhost:3000
Puerto: 3000
Base de Datos: Conectada
Últimas Métricas: 
  - Health: OK
  - Database: Connected
  - Timestamp: 2026-07-10T16:32:45.659Z
```

### Endpoints Activos ✅
```
✅ GET  /api/health         - Sin autenticación
✅ POST /api/auth/register  - Sin autenticación
✅ POST /api/auth/login     - Sin autenticación
✅ GET  /api/auth/me        - Con JWT token
```

### Base de Datos ✅
```
Host: localhost
Puerto: 5432
Base de Datos: hockey_training
Tablas: 10 ✅
Relaciones: 13 ✅
Datos de Ejemplo: Cargados ✅
```

---

## 🎬 Demo Rápida (5 minutos)

### Paso 1: Verificar Servidor (30 segundos)
```bash
curl http://localhost:3000/api/health
```
**Resultado esperado**: Status OK + Database Connected

### Paso 2: Hacer Login (1 minuto)
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"coach.principal@hockey.com","password":"CoachPassword123!"}'
```
**Resultado esperado**: Token JWT generado

### Paso 3: Usar el Token (1 minuto)
```bash
# Copiar el token de la respuesta anterior
TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

# Usar el token
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer $TOKEN"
```
**Resultado esperado**: Datos del usuario actual

### Paso 4: Ver Base de Datos (2 minutos)
```bash
# Conectar a PostgreSQL
psql -U postgres -d hockey_training

# Ver datos
SELECT * FROM users;
SELECT * FROM teams;
SELECT * FROM players;
```

---

## ✅ Checklist de Verificación

- [x] Servidor corriendo en puerto 3000
- [x] Health check responde 200 OK
- [x] Database está conectada
- [x] Login endpoint funciona
- [x] JWT tokens se generan
- [x] Rutas protegidas funcionan
- [x] Datos de ejemplo cargados
- [x] Todas las tablas creadas

---

## 🛠️ Troubleshooting

### Problema: "Failed to connect to localhost:3000"

**Solución**: El servidor no está corriendo
```bash
cd ~/Desktop/Hockey-Training-Platform/backend
npm run dev
```

### Problema: "Database connection failed"

**Solución**: PostgreSQL no está corriendo
```bash
brew services start postgresql@18
```

### Problema: "Invalid credentials"

**Solución**: Usa las credenciales correctas
```
Email: coach.principal@hockey.com
Password: CoachPassword123!
```

---

## 📱 Opciones de Verificación

### 1️⃣ Más Simple (Navegador)
1. Abre: http://localhost:3000/api/health
2. Ves JSON response ✅

### 2️⃣ Recomendado (Terminal)
```bash
cd ~/Desktop/Hockey-Training-Platform/backend
./test-simple.sh
```
*Ve todos los tests en 2 minutos*

### 3️⃣ Completo (Todos los tests)
```bash
cd ~/Desktop/Hockey-Training-Platform/backend
./test-complete.sh
```
*Ve 27 tests diferentes*

### 4️⃣ GUI (Postman/Insomnia)
1. Descargar Postman
2. Crear GET request a: http://localhost:3000/api/health
3. Enviar
4. Ver respuesta JSON

---

## 📊 Respuestas Esperadas

### Health Check ✅
```json
{
  "status": "OK",
  "message": "Backend funcionando con TypeScript",
  "timestamp": "2026-07-10T16:32:45.659Z",
  "database": "Connected"
}
```

### Login Exitoso ✅
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "ac6cfd77-b262-465b-9d5b-37f1c8393358",
    "email": "coach.principal@hockey.com",
    "firstName": "Carlos",
    "lastName": "Rodríguez",
    "role": "coach"
  }
}
```

### Get Current User ✅
```json
{
  "user": {
    "id": "ac6cfd77-b262-465b-9d5b-37f1c8393358",
    "email": "coach.principal@hockey.com",
    "firstName": "Carlos",
    "lastName": "Rodríguez",
    "role": "coach"
  }
}
```

### Error - Wrong Password ❌
```json
{
  "error": "Invalid credentials"
}
```

### Error - Missing Token ❌
```json
{
  "error": "No token provided"
}
```

---

## 🎯 Resumen Rápido

| Verificación | URL | Método | Autenticación |
|---|---|---|---|
| Health Check | http://localhost:3000/api/health | GET | No |
| Register | http://localhost:3000/api/auth/register | POST | No |
| Login | http://localhost:3000/api/auth/login | POST | No |
| Get User | http://localhost:3000/api/auth/me | GET | JWT Token |

---

## 📞 Comandos de Referencia

```bash
# Ver si el servidor está corriendo
curl http://localhost:3000/api/health

# Ver logs del servidor (en otra terminal)
cd ~/Desktop/Hockey-Training-Platform/backend
npm run dev

# Ejecutar tests
./test-simple.sh

# Conectar a BD
psql -U postgres -d hockey_training

# Ver usuarios en BD
psql -U postgres -d hockey_training -c "SELECT * FROM users;"
```

---

## 🟢 Status Actual

**LA APLICACIÓN ESTÁ FUNCIONANDO CORRECTAMENTE** ✅

Puedes:
- ✅ Acceder al servidor en: http://localhost:3000
- ✅ Hacer login con las credenciales proporcionadas
- ✅ Ejecutar tests automatizados
- ✅ Consultar la base de datos

---

**Última actualización**: Julio 10, 2026
**Status del Servidor**: 🟢 OPERACIONAL
**Base de Datos**: 🟢 CONECTADA

