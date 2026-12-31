import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowUpDown, 
  Network, 
  Grid, 
  Sparkles, 
  Split, 
  Search, 
  ArrowRight,
  RotateCcw
} from 'lucide-react';
import { Card } from '@/components/ui/Card';

const categories = [
  {
    name: 'Sorting',
    icon: ArrowUpDown,
    count: 'Quick Sort, Merge Sort',
    description: 'Transform disordered sequences into ordered sets with comparative & divide-and-conquer steps.',
    color: 'text-indigo-500',
    bg: 'bg-indigo-500/10',
    border: 'hover:border-indigo-500/50',
  },
  {
    name: 'Graph',
    icon: Network,
    count: 'BFS, DFS, Dijkstra, Kruskal, Prim, TopoSort',
    description: 'Explore traversals, shortest paths, topological orderings, and minimum spanning trees.',
    color: 'text-cyan-500',
    bg: 'bg-cyan-500/10',
    border: 'hover:border-cyan-500/50',
  },
  {
    name: 'Dynamic Programming',
    icon: Grid,
    count: '0/1 Knapsack, Warshall, Floyd-Warshall',
    description: 'Solve complex optimization problems by breaking them into overlapping subproblems & memoization.',
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10',
    border: 'hover:border-emerald-500/50',
  },
  {
    name: 'Greedy',
    icon: Sparkles,
    count: "Dijkstra, Kruskal, Prim's MST",
    description: 'Construct optimal solutions iteratively by making locally optimal choices at each stage.',
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
    border: 'hover:border-amber-500/50',
  },
  {
    name: 'Divide & Conquer',
    icon: Split,
    count: 'Merge Sort, Quick Sort Partitioning',
    description: 'Break problems into smaller recursive sub-problems, solve directly, and recombine.',
    color: 'text-purple-500',
    bg: 'bg-purple-500/10',
    border: 'hover:border-purple-500/50',
  },
  {
    name: 'Backtracking',
    icon: RotateCcw,
    count: 'State Tree Exploration, DFS Backtracks',
    description: 'Systematically build candidate solutions and discard paths as soon as validity conditions fail.',
    color: 'text-pink-500',
    bg: 'bg-pink-500/10',
    border: 'hover:border-pink-500/50',
  },
  {
    name: 'Searching',
    icon: Search,
    count: 'BFS Layer Search, DFS Deep Search',
    description: 'Locate targets and evaluate search spaces across linear arrays, trees, and connected grids.',
    color: 'text-sky-500',
    bg: 'bg-sky-500/10',
    border: 'hover:border-sky-500/50',
  },
];

export const CategoriesSection: React.FC = () => {
  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <h2 className="text-xs font-bold uppercase tracking-wider text-primary dark:text-cyan-400 mb-2">
          Curated Catalog
        </h2>
        <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Explore by Algorithmic Paradigm
        </h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base mt-3">
          Dive into dedicated visualizers for every fundamental domain in computer science and competitive programming.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
            >
              <Link to={`/dashboard?category=${encodeURIComponent(cat.name)}`}>
                <Card 
                  hoverGlow 
                  className={`h-full flex flex-col justify-between group cursor-pointer transition-all duration-300 ${cat.border}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl ${cat.bg} ${cat.color} flex items-center justify-center transition-transform group-hover:scale-110 duration-200`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                        {cat.count.split(',').length} Models
                      </span>
                    </div>

                    <h4 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-cyan-400 transition-colors">
                      {cat.name}
                    </h4>
                    <p className="text-xs text-primary dark:text-cyan-400/90 font-medium mt-1 mb-2">
                      {cat.count}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-slate-500 group-hover:text-primary dark:group-hover:text-cyan-400">
                    <span>Open Category</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
