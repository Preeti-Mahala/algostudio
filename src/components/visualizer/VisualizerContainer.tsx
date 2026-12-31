import React, { useState } from 'react';
import { Maximize2, Minimize2, Play, BookOpen, ListTree } from 'lucide-react';
import { AlgorithmMetadata } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { AlgorithmIcon } from '@/components/dashboard/AlgorithmIcon';
import { Button } from '@/components/ui/Button';

interface VisualizerContainerProps {
  algorithm: AlgorithmMetadata;
  activeTab: 'visualizer' | 'theory' | 'code' | 'trace';
  onTabChange: (tab: 'visualizer' | 'theory' | 'code' | 'trace') => void;
  inputSection: React.ReactNode;
  visualizerCanvas: React.ReactNode;
  playbackControls: React.ReactNode;
  metricsPanel: React.ReactNode;
  children?: React.ReactNode;
}

export const VisualizerContainer: React.FC<VisualizerContainerProps> = ({
  algorithm,
  activeTab,
  onTabChange,
  inputSection,
  visualizerCanvas,
  playbackControls,
  metricsPanel,
  children,
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const tabs = [
    { id: 'visualizer', label: 'Interactive Lab', icon: Play },
    { id: 'theory', label: 'Theory & Complexity', icon: BookOpen },
    { id: 'trace', label: 'Execution Trace', icon: ListTree },
  ] as const;

  return (
    <div className={`w-full max-w-7xl mx-auto space-y-6 ${isFullscreen ? 'p-4 bg-slate-900 min-h-screen' : ''}`}>
      
      {/* Header bar: Algorithm info, Category badge, Fullscreen button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/15 via-secondary/15 to-accent/15 border border-primary/20 flex items-center justify-center text-primary shadow-xs">
            <AlgorithmIcon name={algorithm.iconName} className="w-6 h-6 text-primary dark:text-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                {algorithm.category}
              </span>
              <Badge difficulty={algorithm.difficulty} />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {algorithm.name}
            </h1>
          </div>
        </div>

        {/* View Tabs & Fullscreen */}
        <div className="flex items-center gap-2">
          {/* Tabs */}
          <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700/80">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Fullscreen toggle button */}
          <Button
            variant="outline"
            size="icon"
            onClick={toggleFullscreen}
            aria-label="Toggle Fullscreen"
            title="Toggle Fullscreen"
            className="hidden sm:inline-flex"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </Button>
        </div>
      </div>

      {/* Main Tab Views */}
      {activeTab === 'visualizer' ? (
        <div className="space-y-6">
          {/* Input Controls */}
          {inputSection}

          {/* Visualization Canvas Area */}
          <div className="relative rounded-2xl glass-card border border-slate-200/80 dark:border-slate-800/80 p-4 sm:p-6 shadow-glass overflow-hidden min-h-[320px] flex items-center justify-center">
            {visualizerCanvas}
          </div>

          {/* Playback Controller */}
          {playbackControls}

          {/* Metrics Output Panel */}
          {metricsPanel}
        </div>
      ) : (
        /* Alternative view (e.g. Theory, Trace, Code) */
        <div className="space-y-6">
          {children}
        </div>
      )}

    </div>
  );
};
