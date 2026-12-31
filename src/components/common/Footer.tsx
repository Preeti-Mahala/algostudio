import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Github, Twitter, Linkedin, Sparkles, Mail } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md mt-auto transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <Link to="/" className="inline-flex items-center group">
              <BrandLogo size="sm" showSubtitle />
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Interactive Analysis of Algorithms engineering lab. Visualize execution step-by-step, inspect complexity bounds, and benchmark sorting algorithms side-by-side.
            </p>
            <div className="flex items-center gap-3 text-slate-400">
              <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-primary transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter" className="hover:text-secondary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:mahalapri@gmail.com" aria-label="Email Support" className="hover:text-primary transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
            <div className="pt-1">
              <a
                href="mailto:mahalapri@gmail.com"
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-cyan-400 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>Support: mahalapri@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Algorithm Categories */}
          <div>
            <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-4">
              Categories
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-500 dark:text-slate-400">
              <li><Link to="/dashboard?category=Sorting" className="hover:text-primary transition-colors">Sorting Algorithms</Link></li>
              <li><Link to="/dashboard?category=Graph" className="hover:text-primary transition-colors">Graph Traversal &amp; MST</Link></li>
              <li><Link to="/dashboard?category=Dynamic+Programming" className="hover:text-primary transition-colors">Dynamic Programming</Link></li>
              <li><Link to="/dashboard?category=Greedy" className="hover:text-primary transition-colors">Greedy Algorithms</Link></li>
              <li><Link to="/dashboard?category=Divide+%26+Conquer" className="hover:text-primary transition-colors">Divide &amp; Conquer</Link></li>
            </ul>
          </div>

          {/* Quick Links (direct routes to live visualizers) */}
          <div>
            <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-4">
              Explore Lab
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-500 dark:text-slate-400">
              <li><Link to="/dashboard" className="hover:text-primary transition-colors">Algorithm Catalog</Link></li>
              <li><Link to="/compare" className="hover:text-primary transition-colors">Comparison Arena</Link></li>
              <li><Link to="/algorithm/quick-sort" className="hover:text-primary transition-colors">Quick Sort Visualizer</Link></li>
              <li><Link to="/algorithm/dijkstra" className="hover:text-primary transition-colors">Dijkstra Shortest Path</Link></li>
              <li><Link to="/algorithm/knapsack-01" className="hover:text-primary transition-colors">0/1 Knapsack DP Table</Link></li>
            </ul>
          </div>

          {/* Tech Stack / Architecture */}
          <div>
            <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-4">
              Engineered With
            </h4>
            <div className="flex flex-wrap gap-2">
              {['React 18', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Zustand', 'Recharts', 'Node.js', 'Express'].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs rounded-lg bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60 font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-xs text-primary font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive AOA Engineering Lab</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 dark:border-slate-800/60 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} AlgoStudio. Built for Computer Science students &amp; educators.</p>
          <p className="flex items-center gap-1">
            Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" /> for clearer algorithm learning
          </p>
        </div>
      </div>
    </footer>
  );
};
