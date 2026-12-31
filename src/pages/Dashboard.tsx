import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Sparkles, AlertCircle } from 'lucide-react';
import { ALGORITHMS_DATA } from '@/data/algorithmsData';
import { AlgorithmCard } from '@/components/dashboard/AlgorithmCard';
import { DashboardFilters } from '@/components/dashboard/DashboardFilters';
import { RecentlyViewedBar } from '@/components/dashboard/RecentlyViewedBar';
import { useAlgorithmStore } from '@/store/useAlgorithmStore';
import { Button } from '@/components/ui/Button';

export const Dashboard: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { isFavorite } = useAlgorithmStore();

  // State initialized from URL query params if present
  const initialCategory = searchParams.get('category') || 'All';
  const initialFilter = searchParams.get('filter') || '';

  const [searchQuery, setSearchQuery] = useState(initialFilter);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Sync category changes with URL search params
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
  }, [searchParams]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedDifficulty('All');
    setShowFavoritesOnly(false);
    setSearchParams({});
  };

  const hasActiveFilters = Boolean(
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedDifficulty !== 'All' ||
    showFavoritesOnly
  );

  // Filter pipeline
  const filteredAlgorithms = useMemo(() => {
    return ALGORITHMS_DATA.filter((algo) => {
      // 1. Text Search query (matches name, description, tags, category, or complexity)
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesName = algo.name.toLowerCase().includes(query);
        const matchesDesc = algo.shortDescription.toLowerCase().includes(query);
        const matchesTags = algo.tags.some((tag) => tag.toLowerCase().includes(query));
        const matchesCategory = algo.category.toLowerCase().includes(query);
        const matchesComplexity = algo.timeComplexity.toLowerCase().includes(query);
        if (!matchesName && !matchesDesc && !matchesTags && !matchesCategory && !matchesComplexity) {
          return false;
        }
      }

      // 2. Category filter
      if (selectedCategory !== 'All') {
        // Special case: "Greedy" and "Divide & Conquer" might match category or tags
        const matchesCat = algo.category === selectedCategory || algo.tags.includes(selectedCategory);
        if (!matchesCat) return false;
      }

      // 3. Difficulty filter
      if (selectedDifficulty !== 'All' && algo.difficulty !== selectedDifficulty) {
        return false;
      }

      // 4. Favorites filter
      if (showFavoritesOnly && !isFavorite(algo.id)) {
        return false;
      }

      return true;
    });
  }, [searchQuery, selectedCategory, selectedDifficulty, showFavoritesOnly, isFavorite]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
      
      {/* Page Title & Subtitle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Algorithm Catalog & Virtual Lab
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Explore, visualize, and analyze foundational algorithms with real-time execution graphs.
              </p>
            </div>
          </div>
        </div>

        {/* Status pill badge */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border border-primary/20 text-xs font-semibold text-primary dark:text-cyan-400">
          <Sparkles className="w-3.5 h-3.5 text-accent animate-pulse" />
          <span>{ALGORITHMS_DATA.length} Models Ready for Simulation</span>
        </div>
      </div>

      {/* Recently Viewed Bar */}
      <RecentlyViewedBar />

      {/* Search & Filter Controls */}
      <DashboardFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        selectedDifficulty={selectedDifficulty}
        onDifficultyChange={setSelectedDifficulty}
        showFavoritesOnly={showFavoritesOnly}
        onToggleFavoritesOnly={() => setShowFavoritesOnly(!showFavoritesOnly)}
        onResetFilters={handleResetFilters}
        totalResults={filteredAlgorithms.length}
        hasActiveFilters={hasActiveFilters}
      />

      {/* Algorithms Card Grid */}
      {filteredAlgorithms.length > 0 ? (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredAlgorithms.map((algo, idx) => (
              <AlgorithmCard key={algo.id} algorithm={algo} index={idx} />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        /* Empty State */
        <div className="py-16 text-center rounded-2xl glass-card border border-dashed border-slate-300 dark:border-slate-800 p-8">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-1">
            No algorithms found
          </h3>
          <p className="text-sm text-slate-500 max-w-sm mx-auto mb-6">
            We couldn't find any algorithms matching your current search and filter criteria.
          </p>
          <Button variant="primary" size="sm" onClick={handleResetFilters}>
            Reset Filters
          </Button>
        </div>
      )}
    </div>
  );
};
