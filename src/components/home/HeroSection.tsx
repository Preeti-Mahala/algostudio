import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  ArrowRight, 
  BarChart3, 
  Search, 
  Zap, 
  CheckCircle2, 
  Cpu 
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { InteractiveDemoCard } from './InteractiveDemoCard';
import { ALGORITHMS_DATA } from '@/data/algorithmsData';

export const HeroSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const navigate = useNavigate();

  const filteredAlgorithms = searchQuery.trim() === ''
    ? []
    : ALGORITHMS_DATA.filter((algo) =>
        algo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        algo.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        algo.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 5);

  const handleSelectAlgo = (route: string) => {
    navigate(route);
  };

  return (
    <section className="relative pt-12 pb-20 md:pt-16 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & Search CTA */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-primary/30 text-xs font-semibold text-primary dark:text-cyan-400 shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-secondary animate-pulse" />
              <span>Next-Gen Algorithm Virtual Lab</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]"
            >
              Master Algorithms With <br />
              <span className="gradient-text">Interactive Visuals</span> & Execution Analysis
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed"
            >
              Step-by-step state animations, dynamic graph builders, real-time complexity meters, 
              dry-run execution traces, and multi-language source code engineered for computer science students and engineers.
            </motion.p>

            {/* Live Search Bar Component */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="relative max-w-md"
            >
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                  placeholder="Search algorithms (Quick Sort, Dijkstra, Knapsack)..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-300 dark:border-slate-700/80 focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm transition-all shadow-sm outline-none"
                />
              </div>

              {/* Autocomplete Dropdown */}
              {isSearchFocused && filteredAlgorithms.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="p-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 dark:border-slate-800">
                    Matching Algorithms
                  </div>
                  {filteredAlgorithms.map((algo) => (
                    <button
                      key={algo.id}
                      onClick={() => handleSelectAlgo(algo.route)}
                      className="w-full text-left px-3.5 py-2.5 hover:bg-slate-100 dark:hover:bg-slate-800/80 flex items-center justify-between text-xs transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Cpu className="w-3.5 h-3.5 text-primary" />
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{algo.name}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
                          {algo.category}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-cyan-500">{algo.timeComplexity}</span>
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <Link to="/dashboard">
                <Button size="lg" variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Launch Algorithm Lab
                </Button>
              </Link>
              <Link to="/compare">
                <Button size="lg" variant="glass" leftIcon={<BarChart3 className="w-4 h-4 text-secondary" />}>
                  Compare Arena
                </Button>
              </Link>
            </motion.div>

            {/* Quick trust metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-6 pt-4 text-xs font-medium text-slate-500 dark:text-slate-400"
            >
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>100% Step Simulation</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-500" />
                <span>5 Languages (C++, Java, Py...)</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Sandbox & Floating Cards */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Top-Right Floating Card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex absolute -top-8 -right-4 z-20 glass-card px-3.5 py-2.5 rounded-xl border border-secondary/30 shadow-glass items-center gap-2.5"
            >
              <div className="w-7 h-7 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                <Cpu className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-800 dark:text-slate-200">Dijkstra Shortest Path</p>
                <p className="text-[10px] font-mono text-cyan-500">O((V + E) log V)</p>
              </div>
            </motion.div>

            {/* Main Interactive Demo Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="w-full relative z-10"
            >
              <InteractiveDemoCard />
            </motion.div>

            {/* Bottom-Left Floating Card */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="hidden sm:flex absolute -bottom-6 -left-6 z-20 glass-card px-3.5 py-2.5 rounded-xl border border-primary/30 shadow-glass items-center gap-2.5"
            >
              <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                DP
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-800 dark:text-slate-200">0/1 Knapsack Matrix</p>
                <p className="text-[10px] font-mono text-emerald-500">Optimal Substructure</p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
