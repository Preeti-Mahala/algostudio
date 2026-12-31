import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const CallToActionSection: React.FC = () => {
  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="relative rounded-3xl overflow-hidden p-8 sm:p-14 text-center bg-gradient-to-r from-primary via-indigo-600 to-secondary text-white shadow-2xl shadow-primary/30">
        
        {/* Decorative background shapes */}
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-cyan-400/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-cyan-200" />
            <span>Interactive Virtual Lab Ready</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Ready to Level Up Your Algorithmic Intuition?
          </h2>

          <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
            Stop memorizing algorithms blindly. Watch how data moves, understand step-by-step pointers, 
            and analyze complexities through visual experimentation.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link to="/dashboard">
              <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100 shadow-xl font-bold" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Launch Algorithm Lab
              </Button>
            </Link>
            <Link to="/compare">
              <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 font-medium">
                Compare Algorithms
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
