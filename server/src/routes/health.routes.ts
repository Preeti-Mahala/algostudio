import { Router, Request, Response } from 'express';
import { isMongoConnected } from '../db.js';

export const healthRouter = Router();

healthRouter.get('/', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'online',
    platform: 'AlgoStudio API Backend',
    database: isMongoConnected() ? 'mongodb' : 'local-file',
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'production',
  });
});
