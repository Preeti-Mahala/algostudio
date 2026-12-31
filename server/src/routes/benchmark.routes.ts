import { Router, Request, Response } from 'express';

export const benchmarkRouter = Router();

benchmarkRouter.post('/', (req: Request, res: Response) => {
  const { algoA = 'quick-sort', algoB = 'merge-sort', inputSize = 100, distribution = 'random' } = req.body;

  const size = Math.min(10000, Math.max(10, Number(inputSize)));

  // Simulated server-side high-throughput benchmark
  const timeA = +(size * Math.log2(size) * 0.00015 + (Math.random() * 0.05)).toFixed(3);
  const timeB = +(size * Math.log2(size) * 0.00022 + (Math.random() * 0.05)).toFixed(3);

  const comparisonsA = Math.round(size * Math.log2(size) * 1.3);
  const comparisonsB = Math.round(size * Math.log2(size) * 1.0);

  const swapsA = Math.round(size * Math.log2(size) * 0.6);
  const swapsB = Math.round(size * Math.log2(size) * 1.0);

  res.status(200).json({
    timestamp: new Date().toISOString(),
    inputSize: size,
    distribution,
    contenderA: {
      id: algoA,
      timeMs: timeA,
      comparisons: comparisonsA,
      swapsOrUpdates: swapsA,
      memoryKb: +(size * 0.008 + 0.5).toFixed(2),
    },
    contenderB: {
      id: algoB,
      timeMs: timeB,
      comparisons: comparisonsB,
      swapsOrUpdates: swapsB,
      memoryKb: +(size * 0.016 + 1.2).toFixed(2),
    },
  });
});
