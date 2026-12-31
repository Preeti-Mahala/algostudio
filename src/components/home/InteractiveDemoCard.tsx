import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const InteractiveDemoCard: React.FC = () => {
  const initialArray = [38, 72, 24, 88, 54, 16, 92, 45, 63, 30];
  const [array, setArray] = useState<number[]>(initialArray);
  const [activeIndices, setActiveIndices] = useState<number[]>([]);
  const [pivotIndex, setPivotIndex] = useState<number | null>(null);
  const [isSorted, setIsSorted] = useState<boolean>(false);
  const [comparisonCount, setComparisonCount] = useState<number>(0);

  const shuffleArray = () => {
    const shuffled = [...initialArray].sort(() => Math.random() - 0.5);
    setArray(shuffled);
    setActiveIndices([]);
    setPivotIndex(null);
    setIsSorted(false);
    setComparisonCount(0);
  };

  // Perform a simple single bubble/quick-partition step simulation for demo
  const performStep = () => {
    if (isSorted) return;
    
    const newArr = [...array];
    let swapped = false;
    
    for (let i = 0; i < newArr.length - 1; i++) {
      if (newArr[i] > newArr[i + 1]) {
        setActiveIndices([i, i + 1]);
        setPivotIndex(i + 1);
        const temp = newArr[i];
        newArr[i] = newArr[i + 1];
        newArr[i + 1] = temp;
        swapped = true;
        setComparisonCount((prev) => prev + 1);
        break;
      }
    }

    setArray(newArr);

    if (!swapped) {
      setIsSorted(true);
      setActiveIndices([]);
      setPivotIndex(null);
    }
  };

  useEffect(() => {
    // Clear highlights after delay
    if (activeIndices.length > 0) {
      const timer = setTimeout(() => {
        setActiveIndices([]);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [activeIndices]);

  return (
    <div className="relative w-full max-w-lg mx-auto glass-card rounded-2xl p-5 border border-primary/20 shadow-glow-primary overflow-hidden">
      {/* Header of demo card */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Live Interactive Mini-Lab
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
          <span>Comparisons: <strong className="text-primary">{comparisonCount}</strong></span>
          {isSorted && (
            <span className="text-emerald-500 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Sorted!
            </span>
          )}
        </div>
      </div>

      {/* Visualizer Bar Array */}
      <div className="h-36 sm:h-44 flex items-end justify-between gap-1.5 sm:gap-2 px-2 py-4 bg-slate-900/40 dark:bg-slate-950/60 rounded-xl mb-4">
        {array.map((value, idx) => {
          const isActive = activeIndices.includes(idx);
          const isPivot = pivotIndex === idx;

          let barColor = 'bg-primary/80 dark:bg-primary';
          if (isSorted) barColor = 'bg-emerald-500 dark:bg-emerald-400';
          else if (isPivot) barColor = 'bg-amber-400';
          else if (isActive) barColor = 'bg-cyan-400';

          return (
            <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
              <motion.div
                layout
                transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                style={{ height: `${value}%` }}
                className={`w-full rounded-t-md transition-colors duration-200 ${barColor} shadow-xs relative group`}
              >
                {/* Floating tooltips */}
                <span className="opacity-0 group-hover:opacity-100 absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono font-bold text-white bg-slate-900 px-1 py-0.5 rounded pointer-events-none transition-opacity">
                  {value}
                </span>
              </motion.div>
              <span className="text-[10px] font-mono text-slate-400 hidden sm:block">
                {value}
              </span>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={shuffleArray}
          leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
        >
          Shuffle
        </Button>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="primary"
            onClick={performStep}
            disabled={isSorted}
            leftIcon={<Play className="w-3.5 h-3.5" />}
          >
            {isSorted ? 'Array Sorted' : 'Step Sort'}
          </Button>
        </div>
      </div>
    </div>
  );
};
