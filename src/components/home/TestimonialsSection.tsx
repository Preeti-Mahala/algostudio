import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Card } from '@/components/ui/Card';

const testimonials = [
  {
    name: 'Dr. Evelyn Reed',
    role: 'Associate Professor of Computer Science',
    institution: 'MIT CSAIL',
    content: 'AlgoStudio has completely transformed how I lecture dynamic programming and graph algorithms. Being able to pause and step through Floyd-Warshall matrix updates in class is an invaluable pedagogical tool.',
    stars: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  },
  {
    name: 'Marcus Chen',
    role: 'Software Engineer',
    institution: 'Google',
    content: 'The step-by-step Quick Sort partition recursion and Kruskal Union-Find visualizer finally made the underlying mechanics click for me when preparing for tech interviews. Cleanest algorithm tool on the web.',
    stars: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  },
  {
    name: 'Sophia Patel',
    role: 'Competitive Programmer & Student',
    institution: 'CMU SCS',
    content: 'Comparing time complexity and swaps in the Comparison Arena helped me understand the real-world constant factor differences between O(N log N) algorithms. The multi-language tabs are pure gold.',
    stars: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  },
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <h2 className="text-xs font-bold uppercase tracking-wider text-accent dark:text-emerald-400 mb-2">
          Community Feedback
        </h2>
        <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Loved by Students, Teachers & Engineers
        </h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base mt-3">
          See how AlgoStudio is empowering learners across university computer science departments and tech labs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((item, idx) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card hoverGlow className="h-full flex flex-col justify-between p-6 relative">
              <Quote className="w-8 h-8 text-primary/15 dark:text-primary/20 absolute top-4 right-4" />
              <div>
                <div className="flex items-center gap-1 mb-3 text-amber-400">
                  {Array.from({ length: item.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6 italic">
                  "{item.content}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-primary/20"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {item.name}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {item.role} • <span className="text-primary">{item.institution}</span>
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
