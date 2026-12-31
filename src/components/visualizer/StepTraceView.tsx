import { BaseVisualizerStep } from '@/types/visualizer';
import { CheckCircle2, Circle, ArrowRight } from 'lucide-react';

interface StepTraceViewProps<TStep extends BaseVisualizerStep> {
  steps: TStep[];
  currentStepIndex: number;
  onSelectStep: (index: number) => void;
}

export const StepTraceView = <TStep extends BaseVisualizerStep>({
  steps,
  currentStepIndex,
  onSelectStep,
}: StepTraceViewProps<TStep>) => {
  if (steps.length === 0) {
    return (
      <div className="p-8 text-center glass-card rounded-2xl border border-slate-200 dark:border-slate-800">
        <p className="text-sm text-slate-500">No execution steps generated yet. Run a simulation to inspect the trace.</p>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800/80 shadow-glass">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200 dark:border-slate-800">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          Complete Execution Trace ({steps.length} Steps)
        </h3>
        <span className="text-xs text-slate-500">
          Click any step to inspect machine state at that exact point in time
        </span>
      </div>

      <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
        {steps.map((step, idx) => {
          const isCurrent = idx === currentStepIndex;
          const isPast = idx < currentStepIndex;

          return (
            <button
              key={idx}
              onClick={() => onSelectStep(idx)}
              className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-start gap-3 ${
                isCurrent
                  ? 'bg-primary/10 border-primary text-slate-900 dark:text-white font-semibold shadow-xs'
                  : 'bg-white/50 dark:bg-slate-900/50 border-slate-200/60 dark:border-slate-800/60 text-slate-600 dark:text-slate-400 hover:border-primary/40'
              }`}
            >
              <div className="mt-0.5">
                {isCurrent ? (
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                ) : isPast ? (
                  <Circle className="w-4 h-4 text-emerald-500/70 shrink-0 fill-emerald-500/20" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-300 dark:text-slate-700 shrink-0" />
                )}
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="font-mono font-bold text-[11px] text-primary">
                    Step {step.stepIndex + 1}
                  </span>
                  {step.explanation.codeLine && (
                    <span className="text-[10px] font-mono text-slate-400">
                      Line {step.explanation.codeLine}
                    </span>
                  )}
                </div>
                <p className="font-medium text-slate-800 dark:text-slate-200">
                  {step.explanation.title}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-normal">
                  {step.explanation.description}
                </p>
              </div>

              <ArrowRight className="w-3.5 h-3.5 text-slate-400 opacity-0 group-hover:opacity-100 shrink-0 mt-1" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
