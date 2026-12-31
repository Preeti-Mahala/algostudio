import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Terminal, Activity, Zap } from 'lucide-react';
import { Card } from '@/components/ui/Card';

export const StatsSection: React.FC = () => {
  const stats = [
    {
      icon: Cpu,
      value: '12+',
      label: 'Core Algorithms',
      subtext: 'Sorting, Graphs, DP, & Greedy',
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
    {
      icon: Terminal,
      value: '5',
      label: 'Supported Languages',
      subtext: 'C, C++, Java, Python, JavaScript',
      color: 'text-secondary',
      bg: 'bg-secondary/10',
    },
    {
      icon: Activity,
      value: '100%',
      label: 'Step-by-Step Tracing',
      subtext: 'Inspect stacks, swaps & variables',
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10',
    },
    {
      icon: Zap,
      value: '< 1ms',
      label: 'Client-Side Execution',
      subtext: 'Zero lag, smooth 60fps animations',
      color: 'text-amber-500',
      bg: 'bg-amber-500/10',
    },
  ];

  return (
    <section className="py-12 border-y border-slate-200/60 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card hoverGlow className="p-5 flex flex-col items-center sm:items-start text-center sm:text-left h-full">
                  <div className={`w-10 h-10 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center mb-3`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white font-mono">
                    {stat.value}
                  </span>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 mt-1">
                    {stat.label}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {stat.subtext}
                  </span>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
