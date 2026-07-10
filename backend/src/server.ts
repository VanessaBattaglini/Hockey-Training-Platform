import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import sequelize from './config/database';
import authRoutes from './routes/authRoutes';
import routineRoutes from './routes/routineRoutes';
import './models'; // Import models to establish relationships

const app: Express = express();
const PORT: number = 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'OK',
    message: 'Backend funcionando con TypeScript',
    timestamp: new Date().toISOString(),
    database: 'Connected',
  });
});

// Auth routes
app.use('/api/auth', authRoutes);

// Routine routes
app.use('/api/routines', routineRoutes);

// Error handling middleware
app.use((err: any, req: Request, res: Response, next: any) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
  });
});

// Start server
async function start() {
  try {
    // Test BD connection
    await sequelize.authenticate();
    console.log('✅ Base de datos conectada');

    // Sync database (create tables if they don't exist)
    // Use { force: false } in production, { force: true } only for development reset
    await sequelize.sync({ alter: true });
    console.log('✅ Tablas sincronizadas');

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📊 API available at http://localhost:${PORT}`);
      console.log(`📝 Auth endpoints: /api/auth/register, /api/auth/login, /api/auth/me`);
      console.log(`🔄 Routine endpoints: /api/routines (GET, POST, PATCH, DELETE, /use, /clone)`);
    });
  } catch (error) {
    console.error('❌ Error conectando a BD:', error);
    process.exit(1);
  }
}

start();
