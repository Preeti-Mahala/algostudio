import { AlgorithmMetadata } from '@/types';
import { ALGORITHMS_DATA } from '@/data/algorithmsData';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const apiService = {
  // Check backend server health
  async checkHealth(): Promise<{ status: string; uptime: number } | null> {
    try {
      const res = await fetch(`${API_BASE_URL}/health`, { signal: AbortSignal.timeout(3000) });
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    }
  },

  // Fetch algorithms (with fallback to local data)
  async getAlgorithms(): Promise<AlgorithmMetadata[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/algorithms`, { signal: AbortSignal.timeout(3000) });
      if (!res.ok) throw new Error('Network error');
      return await res.json();
    } catch {
      // Fallback to bundled client data
      return ALGORITHMS_DATA;
    }
  },

  // Submit benchmark to backend
  async runServerBenchmark(payload: {
    algoA: string;
    algoB: string;
    inputSize: number;
    distribution: string;
  }) {
    try {
      const res = await fetch(`${API_BASE_URL}/benchmark`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) throw new Error('Benchmark failed');
      return await res.json();
    } catch {
      return null;
    }
  },
};
