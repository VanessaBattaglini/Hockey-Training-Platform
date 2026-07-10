"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const database_1 = __importDefault(require("./config/database"));
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const routineRoutes_1 = __importDefault(require("./routes/routineRoutes"));
require("./models"); // Import models to establish relationships
const app = (0, express_1.default)();
const PORT = 3000;
// Middleware
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Routes
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Backend funcionando con TypeScript',
        timestamp: new Date().toISOString(),
        database: 'Connected',
    });
});
// Auth routes
app.use('/api/auth', authRoutes_1.default);
// Routine routes
app.use('/api/routines', routineRoutes_1.default);
// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(err.status || 500).json({
        error: err.message || 'Internal server error',
    });
});
// Start server
async function start() {
    try {
        // Test BD connection
        await database_1.default.authenticate();
        console.log('✅ Base de datos conectada');
        // Sync database (create tables if they don't exist)
        // Use { force: false } in production, { force: true } only for development reset
        await database_1.default.sync({ alter: true });
        console.log('✅ Tablas sincronizadas');
        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
            console.log(`📊 API available at http://localhost:${PORT}`);
            console.log(`📝 Auth endpoints: /api/auth/register, /api/auth/login, /api/auth/me`);
            console.log(`🔄 Routine endpoints: /api/routines (GET, POST, PATCH, DELETE, /use, /clone)`);
        });
    }
    catch (error) {
        console.error('❌ Error conectando a BD:', error);
        process.exit(1);
    }
}
start();
