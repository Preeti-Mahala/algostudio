import React from 'react';
import { motion } from 'framer-motion';
import { SortingStepState } from '@/algorithms/sorting/quickSort';

interface ArrayVisualizerCanvasProps {
  state: SortingStepState;
}

export const ArrayVisualizerCanvas: React.FC<ArrayVisualizerCanvasProps> = ({ state }) => {
  const { array, comparingIndices, swappingIndices, pivotIndex, sortedIndices, subArrayRange } = state;

  const maxVal = Math.max(...array, 1);

  return (
    <div className="w-full flex flex-col items-center justify-between h-[360px] sm:h-[420px] select-none">
      
      {/* Partition Range Indicator Bar */}
      <div className="h-7 w-full flex items-center justify-center">
        {subArrayRange ? (
          <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 animate-in fade-in duration-200">
            Active Sub-Array Window: [{subArrayRange[0]} ... {subArrayRange[1]}]
          </span>
        ) : (
          <span className="text-xs text-slate-400 font-mono">Full Array Scope</span>
        )}
      </div>

      {/* Array Bars Visualization Stage */}
      <div className="w-full flex-1 flex items-end justify-center gap-1.5 sm:gap-2.5 px-2 py-4">
        {array.map((value, idx) => {
          const isPivot = pivotIndex === idx;
          const isComparing = comparingIndices.includes(idx);
          const isSwapping = swappingIndices.includes(idx);
          const isSorted = sortedIndices.includes(idx);
          const isInRange = subArrayRange ? idx >= subArrayRange[0] && idx <= subArrayRange[1] : true;

          // Height percentage with minimum clamp
          const heightPercent = Math.max(12, Math.round((value / maxVal) * 92));

          // Color classification
          let barBg = 'bg-primary/70 dark:bg-primary/80';
          let borderGlow = '';

          if (isPivot) {
            barBg = 'bg-amber-400 shadow-glow-accent';
            borderGlow = 'ring-2 ring-amber-300 dark:ring-amber-500';
          } else if (isSwapping) {
            barBg = 'bg-red-500 shadow-md shadow-red-500/30';
          } else if (isComparing) {
            barBg = 'bg-cyan-400 shadow-glow-secondary';
            borderGlow = 'ring-2 ring-cyan-300 dark:ring-cyan-500';
          } else if (isSorted) {
            barBg = 'bg-emerald-500 shadow-xs';
          } else if (!isInRange) {
            barBg = 'bg-slate-300 dark:bg-slate-700 opacity-40';
          }

          return (
            <div
              key={idx}
              className="flex-1 max-w-[48px] min-w-[20px] flex flex-col items-center justify-end h-full group"
            >
              {/* Value Label above bar */}
              <span
                className={`text-[10px] sm:text-xs font-mono font-bold mb-1 transition-opacity ${
                  isPivot || isComparing || isSwapping
                    ? 'opacity-100 text-slate-900 dark:text-white scale-110'
                    : 'text-slate-500 dark:text-slate-400 opacity-80 group-hover:opacity-100'
                }`}
              >
                {value}
              </span>

              {/* Animated Bar */}
              <motion.div
                layout
                transition={{ type: 'spring', damping: 22, stiffness: 350 }}
                style={{ height: `${heightPercent}%` }}
                className={`w-full rounded-t-lg flex items-center justify-center transition-colors duration-200 ${barBg} ${borderGlow} relative overflow-hidden`}
              >
                {/* Pointer role tag */}
                {isPivot && (
                  <span className="hidden sm:block text-[9px] font-black uppercase text-slate-950 tracking-tighter absolute bottom-1">
                    PIVOT
                  </span>
                )}
              </motion.div>

              {/* Array Index underneath */}
              <span className="text-[9px] sm:text-[10px] font-mono text-slate-400 dark:text-slate-500 mt-1.5">
                [{idx}]
              </span>
            </div>
          );
        })}
      </div>

      {/* Visual Color Legend Bar */}
      <div className="flex flex-wrap items-center justify-center gap-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] font-medium text-slate-600 dark:text-slate-400">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-primary/80 inline-block" />
          <span>Default</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-amber-400 inline-block" />
          <span>Pivot / Mid</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-cyan-400 inline-block" />
          <span>Comparing</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-red-500 inline-block" />
          <span>Swapping / Write</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-emerald-500 inline-block" />
          <span>Sorted</span>
        </div>
      </div>
    </div>
  );
};
