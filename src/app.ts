import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import routes from './routes';
import { errorHandler } from './middlewares/error.middleware';
import { sendSuccess, sendError } from './utils/apiResponse';

const app: Application = express();

// Middlewares
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root Welcome Endpoint
app.get('/', (_req: Request, res: Response) => {
  return sendSuccess(
    res,
    'Welcome to NovaMart REST API Service',
    {
      version: '1.0.0',
      status: 'UP',
      health: 'http://localhost:5000/health',
      endpoints: {
        auth: '/api/auth',
        users: '/api/users',
        categories: '/api/categories',
        products: '/api/products',
        reviews: '/api/reviews',
      },
    }
  );
});

// Health Check Endpoint
app.get('/health', (_req: Request, res: Response) => {
  return sendSuccess(
    res,
    'NovaMart REST API service is healthy and operational',
    {
      status: 'UP',
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'development',
    }
  );
});

// API Routes
app.use('/api', routes);

// 404 Route Handler
app.use((_req: Request, res: Response) => {
  return sendError(res, 'Route not found', 404);
});

// Global Error Middleware
app.use(errorHandler);

export default app;
