import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { healthRouter } from './routes/health.routes.js';
import { algorithmsRouter } from './routes/algorithms.routes.js';
import { benchmarkRouter } from './routes/benchmark.routes.js';
import { authRouter } from './routes/auth.routes.js';
import { connectDatabase } from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB Atlas (falls back to local JSON store if MONGODB_URI is unset)
void connectDatabase();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/health', healthRouter);
app.use('/api/algorithms', algorithmsRouter);
app.use('/api/benchmark', benchmarkRouter);
app.use('/api/auth', authRouter);

// Root fallback
app.get('/', (_req: Request, res: Response) => {
  res.send('AlgoStudio API Server is running. Access endpoints via /api/health, /api/algorithms, /api/benchmark, /api/auth.');
});

// Start Server
app.listen(PORT, () => {
  console.log(`[AlgoStudio Server] Running on port ${PORT}`);
});

export default app;
