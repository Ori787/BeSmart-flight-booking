import { Router, Request, Response } from 'express';
import { getConnectionStatus } from '../database/connection';
import { logger } from '../utils/logger';

export const healthRouter = Router();

healthRouter.get('/', (req: Request, res: Response) => {
  const dbStatus = getConnectionStatus();
  
  const health = {
    status: dbStatus ? 'healthy' : 'unhealthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env['NODE_ENV'] || 'development',
    version: process.env['npm_package_version'] || '1.0.0',
    services: {
      database: dbStatus ? 'connected' : 'disconnected',
      cache: 'unknown',
      socket: 'running',
    },
    memory: {
      used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
      total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
    },
  };

  const statusCode = health.status === 'healthy' ? 200 : 503;
  
  res.status(statusCode).json(health);
});

healthRouter.get('/ready', (req: Request, res: Response) => {
  const dbStatus = getConnectionStatus();
  
  if (dbStatus) {
    res.status(200).json({ status: 'ready' });
  } else {
    res.status(503).json({ status: 'not ready' });
  }
});

healthRouter.get('/live', (req: Request, res: Response) => {
  res.status(200).json({ status: 'alive' });
}); 