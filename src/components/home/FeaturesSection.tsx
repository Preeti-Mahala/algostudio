import React from 'react';
import { motion } from 'framer-motion';
import { 
  PlayCircle, 
  GitBranch, 
  Activity, 
  Code2, 
  BookOpen, 
  BarChart2 
} from 'lucide-react';
import { Card } from '@/components/ui/Card';

const features = [
  {
    icon: PlayCircle,
    title: 'Full Playback Controller',
    description: 'Play, pause, step forward or backward, and adjust execution speed down to the millisecond to inspect complex state transitions.',
    color: 'text-indigo-500',
    bg: 'bg-indigo-500/10',
  },
  {
    icon: GitBranch,
    title: 'Dynamic Graph Builder',
    description: 'Create custom nodes, drag vertices, add directed or weighted edges, and run Dijkstra, Prim, Kruskal, or BFS/DFS immediately.',
    color: 'text-cyan-500',
    bg: 'bg-cyan-500/10',
  },
  {
    icon: Activity,
    title: 'Live Metrics & Complexity',
    description: 'Track real-time comparisons, swaps, memory footprint estimations, and loop iterations alongside Big-O asymptotic bounds.',
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10',
  },
  {
    icon: Code2,
    title: 'Multi-Language Implementations',
    description: 'Instant tabs for C, C++, Java, Python, and JavaScript with clean syntax highlighting, one-click copy, and file download.',
    color: 'text-purple-500',
    bg: 'bg-purple-500/10',
  },
  {
    icon: BookOpen,
    title: 'Dry Run & Theoretical Depth',
    description: 'Synchronized pseudocode line highlighting, recurrence relations, applications, trade-offs, and curated interview questions.',
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
  },
  {
    icon: BarChart2,
    title: 'Comparison Arena',
    description: 'Benchmark Quick Sort, Merge Sort, Heap Sort, Insertion Sort, Bubble Sort, and Selection Sort head-to-head on identical datasets with interactive Recharts.',
    color: 'text-pink-500',
    bg: 'bg-pink-500/10',
  },
];

export const FeaturesSection: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50/50 dark:bg-slate-900/40 border-y border-slate-200/60 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-xs font-bold uppercase tracking-wider text-secondary dark:text-cyan-400 mb-2">
            Why AlgoStudio?
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Engineered for Deeper Conceptual Mastery
          </h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base mt-3">
            Combining step-by-step interactive visualization, dry-run tracing, multi-language code, and empirical complexity benchmarking in one focused lab.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
              >
                <Card hoverGlow className="h-full flex flex-col p-6">
                  <div className={`w-12 h-12 rounded-xl ${feature.bg} ${feature.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
