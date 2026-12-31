import React from 'react';
import { 
  Clock, 
  HardDrive, 
  GitCommit, 
  ArrowLeftRight, 
  Layers, 
  Info,
  CheckCircle2
} from 'lucide-react';
import { VisualizerMetrics, StepExplanation } from '@/types/visualizer';
import { Card } from '@/components/ui/Card';

interface MetricsOutputPanelProps {
  metrics: VisualizerMetrics;
  explanation?: StepExplanation | null;
  resultTitle?: string;
  resultValue?: string | number | null;
}

export const MetricsOutputPanel: React.FC<MetricsOutputPanelProps> = ({
  metrics,
  explanation,
  resultTitle = 'Final Result',
  resultValue,
}) => {
  const metricCards = [
    {
      label: 'Execution Time',
      value: `${metrics.executionTimeMs.toFixed(2)} ms`,
      icon: Clock,
      color: 'text-indigo-500',
      bg: 'bg-indigo-500/10',
    },
    {
      label: 'Memory Estimate',
      value: `${metrics.memoryUsedKb.toFixed(1)} KB`,
      icon: HardDrive,
      color: 'text-cyan-500',
      bg: 'bg-cyan-500/10',
    },
    {
      label: 'Comparisons',
      value: metrics.comparisons.toLocaleString(),
      icon: GitCommit,
      color: 'text-amber-500',
      bg: 'bg-amber-500/10',
    },
    {
      label: 'Swaps / Updates',
      value: metrics.swaps.toLocaleString(),
      icon: ArrowLeftRight,
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10',
    },
    {
      label: 'Total Iterations',
      value: metrics.iterations.toLocaleString(),
      icon: Layers,
      color: 'text-purple-500',
      bg: 'bg-purple-500/10',
    },
  ];

  return (
    <div className="space-y-4">
      {/* 5-Column Live Metrics Profiler Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {metricCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card
              key={card.label}
              className="p-3.5 flex flex-col justify-between border border-slate-200/80 dark:border-slate-800/80 shadow-xs"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {card.label}
                </span>
                <div className={`p-1.5 rounded-lg ${card.bg} ${card.color}`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
              </div>
              <span className="text-lg font-bold font-mono tracking-tight text-slate-900 dark:text-white">
                {card.value}
              </span>
            </Card>
          );
        })}
      </div>

      {/* Step Explanation Card with Contextual Insights */}
      {explanation && (
        <div className="glass-card rounded-2xl p-4 border border-primary/20 bg-primary/[0.02] dark:bg-primary/[0.04] space-y-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-primary shrink-0" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-primary dark:text-cyan-400">
                {explanation.title || 'Current Step Action'}
              </h4>
            </div>
            {explanation.codeLine && (
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
                Pseudocode Line {explanation.codeLine}
              </span>
            )}
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
            {explanation.description}
          </p>
          {explanation.details && (
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
              {explanation.details}
            </p>
          )}
        </div>
      )}

      {/* Custom Result Output (e.g. Sorted Array, Shortest Path, MST Cost) */}
      {resultValue !== undefined && resultValue !== null && (
        <div className="glass-card rounded-2xl p-4 border border-emerald-500/30 bg-emerald-500/[0.03] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
            <div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                {resultTitle}
              </span>
              <span className="text-sm font-bold font-mono text-slate-900 dark:text-white">
                {String(resultValue)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
