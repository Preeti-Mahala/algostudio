import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, BookOpen, Star, Clock, HardDrive } from 'lucide-react';
import { AlgorithmMetadata } from '@/types';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { AlgorithmIcon } from './AlgorithmIcon';
import { useAlgorithmStore } from '@/store/useAlgorithmStore';

interface AlgorithmCardProps {
  algorithm: AlgorithmMetadata;
  index: number;
}

export const AlgorithmCard: React.FC<AlgorithmCardProps> = ({ algorithm, index }) => {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite, addRecentlyViewed } = useAlgorithmStore();
  const favorite = isFavorite(algorithm.id);

  const handleRun = () => {
    addRecentlyViewed(algorithm.id);
    navigate(`${algorithm.route}?mode=visualizer`);
  };

  const handleLearn = () => {
    addRecentlyViewed(algorithm.id);
    navigate(`${algorithm.route}?mode=theory`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.05 }}
      layout
    >
      <Card
        hoverGlow
        className="h-full flex flex-col justify-between group p-6 relative border border-slate-200/80 dark:border-slate-800/80 hover:border-primary/40 transition-all duration-300 shadow-sm hover:shadow-lg"
      >
        {/* Top bar: Icon, Badges, Favorite Star */}
        <div>
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-105 transition-transform duration-200 shadow-xs">
                <AlgorithmIcon name={algorithm.iconName} className="w-6 h-6 text-primary dark:text-cyan-400" />
              </div>
              <div>
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
                  {algorithm.category}
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-cyan-400 transition-colors">
                  {algorithm.name}
                </h3>
              </div>
            </div>

            {/* Favorite Star Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(algorithm.id);
              }}
              title={favorite ? 'Remove from favorites' : 'Add to favorites'}
              className="p-1.5 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Star
                className={`w-4 h-4 transition-transform active:scale-125 ${
                  favorite ? 'text-amber-400 fill-amber-400' : ''
                }`}
              />
            </button>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-4 leading-relaxed">
            {algorithm.shortDescription}
          </p>

          {/* Tags list */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            <Badge difficulty={algorithm.difficulty} />
            {algorithm.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700/60"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Complexity Box */}
          <div className="grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/40 mb-6 font-mono text-xs">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
              <div className="truncate">
                <span className="text-[10px] text-slate-400 block font-sans">Time</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{algorithm.timeComplexity}</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <HardDrive className="w-3.5 h-3.5 text-secondary shrink-0" />
              <div className="truncate">
                <span className="text-[10px] text-slate-400 block font-sans">Space</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{algorithm.spaceComplexity}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons: Run & Learn */}
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
          <Button
            variant="glass"
            size="sm"
            onClick={handleLearn}
            leftIcon={<BookOpen className="w-3.5 h-3.5" />}
            className="w-full text-xs"
          >
            Learn
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handleRun}
            leftIcon={<Play className="w-3.5 h-3.5 fill-current" />}
            className="w-full text-xs"
          >
            Run
          </Button>
        </div>
      </Card>
    </motion.div>
  );
};
