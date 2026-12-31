import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  LineChart,
  Line,
} from 'recharts';
import { BenchmarkResult, generateComplexityCurves } from '@/utils/benchmarkRunner';
import { Card } from '@/components/ui/Card';
import { TrendingUp, Clock, HardDrive, GitCommit } from 'lucide-react';

interface ComparisonChartsProps {
  resultA: BenchmarkResult;
  resultB: BenchmarkResult;
}

export const ComparisonCharts: React.FC<ComparisonChartsProps> = ({ resultA, resultB }) => {
  // Ensure unique series keys in charts even if comparing the exact same algorithm
  const keyA = resultA.name === resultB.name ? `${resultA.name} (Contender A)` : resultA.name;
  const keyB = resultA.name === resultB.name ? `${resultB.name} (Contender B)` : resultB.name;

  // Data for Execution Time BarChart
  const timeData = [
    {
      metric: 'Runtime (ms)',
      [keyA]: resultA.timeMs,
      [keyB]: resultB.timeMs,
    },
  ];

  // Data for Operations BarChart
  const operationsData = [
    {
      metric: 'Comparisons',
      [keyA]: resultA.comparisons,
      [keyB]: resultB.comparisons,
    },
    {
      metric: 'Swaps / Writes',
      [keyA]: resultA.swapsOrUpdates,
      [keyB]: resultB.swapsOrUpdates,
    },
  ];

  // Data for Memory BarChart
  const memoryData = [
    {
      metric: 'Memory (KB)',
      [keyA]: resultA.memoryKb,
      [keyB]: resultB.memoryKb,
    },
  ];

  const complexityData = generateComplexityCurves(resultA.inputSize);

  return (
    <div className="space-y-6">
      
      {/* 3 Metric Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Execution Time Chart */}
        <Card className="p-5 border border-slate-200/80 dark:border-slate-800/80">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-4 h-4 text-primary" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Execution Runtime (ms)
            </h4>
          </div>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={timeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="metric" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: 8, fontSize: 12, color: '#fff' }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey={keyA} fill="#6366F1" radius={[6, 6, 0, 0]} />
                <Bar dataKey={keyB} fill="#06B6D4" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Operations Count Chart */}
        <Card className="p-5 border border-slate-200/80 dark:border-slate-800/80">
          <div className="flex items-center gap-2 mb-3">
            <GitCommit className="w-4 h-4 text-emerald-500" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Operations & Swaps
            </h4>
          </div>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={operationsData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="metric" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: 8, fontSize: 12, color: '#fff' }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey={keyA} fill="#6366F1" radius={[6, 6, 0, 0]} />
                <Bar dataKey={keyB} fill="#06B6D4" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Memory Footprint Chart */}
        <Card className="p-5 border border-slate-200/80 dark:border-slate-800/80">
          <div className="flex items-center gap-2 mb-3">
            <HardDrive className="w-4 h-4 text-secondary" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Auxiliary Space (KB)
            </h4>
          </div>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={memoryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="metric" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: 8, fontSize: 12, color: '#fff' }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey={keyA} fill="#6366F1" radius={[6, 6, 0, 0]} />
                <Bar dataKey={keyB} fill="#06B6D4" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

      </div>

      {/* Asymptotic Growth Curves */}
      <Card className="p-6 border border-slate-200/80 dark:border-slate-800/80">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Theoretical Complexity Asymptotic Growth Curves
              </h4>
              <p className="text-xs text-slate-500">
                Growth trajectory of O(N), O(N log N), and O(N²) as input size N scales.
              </p>
            </div>
          </div>
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold">
            Current N = {resultA.inputSize}
          </span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={complexityData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
              <XAxis dataKey="n" label={{ value: 'Input Size (N)', position: 'insideBottom', offset: -5, fontSize: 11 }} tick={{ fontSize: 11 }} />
              <YAxis label={{ value: 'Operations', angle: -90, position: 'insideLeft', fontSize: 11 }} tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: 8, fontSize: 12, color: '#fff' }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Line type="monotone" dataKey="O(N)" stroke="#10B981" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="O(N log N)" stroke="#6366F1" strokeWidth={2.5} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="O(N²)" stroke="#EF4444" strokeWidth={2} strokeDasharray="5 5" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

    </div>
  );
};
