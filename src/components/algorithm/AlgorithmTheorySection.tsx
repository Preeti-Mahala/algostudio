import React, { useState } from 'react';
import { 
  BookOpen, 
  Target, 
  Compass, 
  Clock, 
  HardDrive, 
  CheckCircle2, 
  XCircle, 
  Briefcase, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp,
  FileCode2,
  Copy,
  Check
} from 'lucide-react';
import { AlgorithmDetailContent } from '@/data/algorithmDetailsData';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

interface AlgorithmTheorySectionProps {
  content: AlgorithmDetailContent;
}

export const AlgorithmTheorySection: React.FC<AlgorithmTheorySectionProps> = ({ content }) => {
  const [expandedQuestions, setExpandedQuestions] = useState<number[]>([0]);
  const [copiedPseudo, setCopiedPseudo] = useState(false);

  const toggleQuestion = (idx: number) => {
    if (expandedQuestions.includes(idx)) {
      setExpandedQuestions(expandedQuestions.filter((q) => q !== idx));
    } else {
      setExpandedQuestions([...expandedQuestions, idx]);
    }
  };

  const handleCopyPseudo = () => {
    navigator.clipboard.writeText(content.pseudoCode);
    setCopiedPseudo(true);
    setTimeout(() => setCopiedPseudo(false), 2000);
  };

  return (
    <div className="space-y-8">
      
      {/* 1. Overview & Problem Statement */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 border border-slate-200/80 dark:border-slate-800/80">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-5 h-5 text-primary" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Conceptual Overview</h3>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {content.overview}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-3">
            {content.theory}
          </p>
        </Card>

        <Card className="p-6 border border-slate-200/80 dark:border-slate-800/80">
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-5 h-5 text-secondary" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Problem Statement & Goal</h3>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
            {content.problemStatement}
          </p>
          <div className="flex items-center gap-2 mb-2">
            <Compass className="w-4 h-4 text-emerald-500" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">Algorithmic Strategy</h4>
          </div>
          <pre className="text-xs text-slate-600 dark:text-slate-400 font-sans whitespace-pre-line leading-relaxed">
            {content.approach}
          </pre>
        </Card>
      </div>

      {/* 2. Pseudocode Box */}
      <Card className="p-6 border border-slate-200/80 dark:border-slate-800/80">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <FileCode2 className="w-5 h-5 text-primary" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Standard Pseudocode</h3>
          </div>
          <Button
            size="sm"
            variant="ghost"
            onClick={handleCopyPseudo}
            leftIcon={copiedPseudo ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            className="text-xs"
          >
            {copiedPseudo ? 'Copied' : 'Copy Pseudocode'}
          </Button>
        </div>
        <pre className="p-4 rounded-xl bg-slate-950 text-slate-200 font-mono text-xs overflow-x-auto leading-relaxed">
          {content.pseudoCode}
        </pre>
      </Card>

      {/* 3. Step-by-Step Dry Run Trace */}
      <Card className="p-6 border border-slate-200/80 dark:border-slate-800/80">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">
          Concrete Dry Run Walkthrough
        </h3>
        <div className="space-y-3">
          {content.dryRunSteps.map((step, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-850/60 border border-slate-200/60 dark:border-slate-700/60 flex items-start gap-3 text-xs"
            >
              <span className="font-mono font-bold text-primary px-2 py-0.5 rounded bg-primary/10 shrink-0">
                Phase {idx + 1}
              </span>
              <div>
                <p className="font-semibold text-slate-900 dark:text-slate-100">{step.step}</p>
                <p className="text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">{step.explanation}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* 4. Complexity Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Time Complexity */}
        <Card className="p-6 border border-slate-200/80 dark:border-slate-800/80">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-indigo-500" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Time Complexity Breakdown</h3>
          </div>
          <div className="grid grid-cols-3 gap-2 mb-4 text-center font-mono">
            <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800">
              <span className="text-[10px] text-slate-400 block font-sans">Best Case</span>
              <span className="text-xs sm:text-sm font-bold text-emerald-500">{content.timeComplexity.best}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800">
              <span className="text-[10px] text-slate-400 block font-sans">Average Case</span>
              <span className="text-xs sm:text-sm font-bold text-indigo-500">{content.timeComplexity.average}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800">
              <span className="text-[10px] text-slate-400 block font-sans">Worst Case</span>
              <span className="text-xs sm:text-sm font-bold text-red-500">{content.timeComplexity.worst}</span>
            </div>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {content.timeComplexity.explanation}
          </p>
        </Card>

        {/* Space Complexity */}
        <Card className="p-6 border border-slate-200/80 dark:border-slate-800/80">
          <div className="flex items-center gap-2 mb-4">
            <HardDrive className="w-5 h-5 text-cyan-500" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Space Complexity Analysis</h3>
          </div>
          <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 mb-4 text-center font-mono">
            <span className="text-[10px] text-slate-400 block font-sans">Auxiliary Memory Bound</span>
            <span className="text-base font-bold text-cyan-500">{content.spaceComplexity.complexity}</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {content.spaceComplexity.explanation}
          </p>
        </Card>
      </div>

      {/* 5. Applications, Advantages & Disadvantages */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Applications */}
        <Card className="p-6 border border-slate-200/80 dark:border-slate-800/80">
          <div className="flex items-center gap-2 mb-3">
            <Briefcase className="w-4 h-4 text-amber-500" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Real-World Applications</h4>
          </div>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
            {content.applications.map((app, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">•</span>
                <span>{app}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Advantages */}
        <Card className="p-6 border border-slate-200/80 dark:border-slate-800/80">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Advantages</h4>
          </div>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
            {content.advantages.map((adv, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">✓</span>
                <span>{adv}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Disadvantages */}
        <Card className="p-6 border border-slate-200/80 dark:border-slate-800/80">
          <div className="flex items-center gap-2 mb-3">
            <XCircle className="w-4 h-4 text-red-500" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Disadvantages</h4>
          </div>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
            {content.disadvantages.map((dis, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-red-500 font-bold">✕</span>
                <span>{dis}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* 6. Curated Interview Questions */}
      <Card className="p-6 border border-slate-200/80 dark:border-slate-800/80">
        <div className="flex items-center gap-2 mb-4">
          <HelpCircle className="w-5 h-5 text-primary" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Interview Questions & Solutions
          </h3>
        </div>
        <div className="space-y-3">
          {content.interviewQuestions.map((q, idx) => {
            const isExpanded = expandedQuestions.includes(idx);
            return (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
              >
                <button
                  onClick={() => toggleQuestion(idx)}
                  className="w-full p-4 flex items-center justify-between text-left text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-primary font-bold">Q{idx + 1}.</span>
                    <span>{q.question}</span>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>
                {isExpanded && (
                  <div className="p-4 pt-0 text-xs sm:text-sm text-slate-600 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-900/40 border-t border-slate-100 dark:border-slate-800 leading-relaxed">
                    <p className="mt-2 text-slate-700 dark:text-slate-300">
                      <strong className="text-emerald-500 font-semibold">Answer: </strong>
                      {q.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Card>

    </div>
  );
};
