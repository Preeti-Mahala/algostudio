import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { ALGORITHMS_DATA } from '@/data/algorithmsData';
import { useAlgorithmStore } from '@/store/useAlgorithmStore';

export const RecentlyViewedBar: React.FC = () => {
  const { recentlyViewed } = useAlgorithmStore();

  if (!recentlyViewed || recentlyViewed.length === 0) return null;

  const recentAlgos = recentlyViewed
    .map((id) => ALGORITHMS_DATA.find((algo) => algo.id === id))
    .filter(Boolean);

  if (recentAlgos.length === 0) return null;

  return (
    <div className="mb-8 p-3.5 rounded-2xl glass-card border border-primary/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
        <Clock className="w-4 h-4 text-primary" />
        <span>Recently Explored:</span>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
        {recentAlgos.map((algo) => (
          <Link
            key={algo!.id}
            to={algo!.route}
            className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 hover:border-primary text-xs font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap transition-colors"
          >
            <span>{algo!.name}</span>
            <ArrowRight className="w-3 h-3 text-slate-400" />
          </Link>
        ))}
      </div>
    </div>
  );
};
