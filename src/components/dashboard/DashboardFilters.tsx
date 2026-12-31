import React from 'react';
import { Search, X, Star, Filter } from 'lucide-react';
import { AlgorithmCategory, DifficultyLevel } from '@/types';
import { Button } from '@/components/ui/Button';

interface DashboardFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedDifficulty: string;
  onDifficultyChange: (difficulty: string) => void;
  showFavoritesOnly: boolean;
  onToggleFavoritesOnly: () => void;
  onResetFilters: () => void;
  totalResults: number;
  hasActiveFilters: boolean;
}

const CATEGORIES: (AlgorithmCategory | 'All')[] = [
  'All',
  'Sorting',
  'Graph',
  'Dynamic Programming',
  'Greedy',
  'Divide & Conquer',
  'Backtracking',
  'Searching',
];

const DIFFICULTIES: (DifficultyLevel | 'All')[] = ['All', 'Easy', 'Medium', 'Hard'];

export const DashboardFilters: React.FC<DashboardFiltersProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedDifficulty,
  onDifficultyChange,
  showFavoritesOnly,
  onToggleFavoritesOnly,
  onResetFilters,
  totalResults,
  hasActiveFilters,
}) => {
  return (
    <div className="space-y-5 mb-8">
      {/* Top row: Search input + Quick toggles */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by name, tag, category, or complexity (e.g., Quick, O(N log N))..."
            className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-xs"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Favorites only button */}
        <Button
          variant={showFavoritesOnly ? 'primary' : 'outline'}
          size="md"
          onClick={onToggleFavoritesOnly}
          leftIcon={<Star className={`w-4 h-4 ${showFavoritesOnly ? 'fill-white' : 'text-amber-500'}`} />}
          className="shrink-0 text-xs sm:text-sm"
        >
          Favorites
        </Button>

        {/* Difficulty Selector */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700/80 shrink-0">
          {DIFFICULTIES.map((diff) => (
            <button
              key={diff}
              onClick={() => onDifficultyChange(diff)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                selectedDifficulty === diff
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* Category Pills Slider */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs">
        <span className="flex items-center gap-1 text-slate-400 dark:text-slate-500 font-medium shrink-0 mr-1">
          <Filter className="w-3.5 h-3.5" />
          <span>Category:</span>
        </span>
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`px-3.5 py-1.5 rounded-xl font-medium shrink-0 transition-all ${
                isSelected
                  ? 'bg-primary text-white shadow-sm shadow-primary/30 font-semibold'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-primary/40'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Results Count & Reset row */}
      <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-100 dark:border-slate-800/80 pt-3">
        <span>
          Showing <strong className="text-slate-800 dark:text-slate-200 font-mono">{totalResults}</strong> algorithm{totalResults === 1 ? '' : 's'}
        </span>
        {hasActiveFilters && (
          <button
            onClick={onResetFilters}
            className="text-primary hover:text-primary-hover font-semibold flex items-center gap-1"
          >
            <X className="w-3.5 h-3.5" />
            Reset all filters
          </button>
        )}
      </div>
    </div>
  );
};
