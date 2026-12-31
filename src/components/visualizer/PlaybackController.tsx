import React from 'react';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  RotateCcw, 
  Gauge,
  Sparkles
} from 'lucide-react';
import { PlaybackStatus } from '@/types/visualizer';
import { Button } from '@/components/ui/Button';

interface PlaybackControllerProps {
  currentStepIndex: number;
  totalSteps: number;
  status: PlaybackStatus;
  speed: number;
  onPlay: () => void;
  onPause: () => void;
  onStepForward: () => void;
  onStepBackward: () => void;
  onReset: () => void;
  onJumpToStep: (index: number) => void;
  onSpeedChange: (speed: number) => void;
}

export const PlaybackController: React.FC<PlaybackControllerProps> = ({
  currentStepIndex,
  totalSteps,
  status,
  speed,
  onPlay,
  onPause,
  onStepForward,
  onStepBackward,
  onReset,
  onJumpToStep,
  onSpeedChange,
}) => {
  const isPlaying = status === 'PLAYING';
  const speedOptions = [0.5, 1, 1.5, 2, 4];

  return (
    <div className="w-full glass-card rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800/80 shadow-glass space-y-4">
      
      {/* Top: Timeline progress scrubber */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-slate-700 dark:text-slate-200">Timeline</span>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-primary font-bold">
              {totalSteps > 0 ? currentStepIndex + 1 : 0} / {totalSteps}
            </span>
          </div>
          <div>
            {status === 'COMPLETED' ? (
              <span className="inline-flex items-center gap-1 text-emerald-500 font-semibold font-sans">
                <Sparkles className="w-3.5 h-3.5" /> Completed
              </span>
            ) : status === 'PLAYING' ? (
              <span className="inline-flex items-center gap-1 text-primary font-sans animate-pulse">
                Simulating...
              </span>
            ) : (
              <span className="text-slate-400 font-sans">{status}</span>
            )}
          </div>
        </div>

        {/* Custom Range Slider */}
        <div className="relative flex items-center">
          <input
            type="range"
            min={0}
            max={Math.max(0, totalSteps - 1)}
            value={currentStepIndex}
            onChange={(e) => onJumpToStep(Number(e.target.value))}
            disabled={totalSteps <= 1}
            aria-label="Simulation step timeline"
            className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none"
          />
        </div>
      </div>

      {/* Main playback control buttons & speed settings */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
        
        {/* Playback action buttons */}
        <div className="flex items-center gap-2">
          {/* Reset / Start */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onReset}
            disabled={currentStepIndex === 0 && status === 'IDLE'}
            aria-label="Reset to beginning"
            title="Reset to beginning"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>

          {/* Step Backward */}
          <Button
            variant="outline"
            size="icon"
            onClick={onStepBackward}
            disabled={currentStepIndex === 0}
            aria-label="Previous step"
            title="Step backward"
          >
            <SkipBack className="w-4 h-4" />
          </Button>

          {/* Big Play / Pause */}
          <Button
            variant="primary"
            size="md"
            onClick={isPlaying ? onPause : onPlay}
            disabled={totalSteps <= 1}
            leftIcon={isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white" />}
            className="px-6 font-bold shadow-glow-primary"
          >
            {isPlaying ? 'Pause' : status === 'COMPLETED' ? 'Replay' : 'Play'}
          </Button>

          {/* Step Forward */}
          <Button
            variant="outline"
            size="icon"
            onClick={onStepForward}
            disabled={currentStepIndex >= totalSteps - 1}
            aria-label="Next step"
            title="Step forward"
          >
            <SkipForward className="w-4 h-4" />
          </Button>
        </div>

        {/* Speed Multiplier Bar */}
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <div className="flex items-center gap-1 text-slate-400 mr-1">
            <Gauge className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Speed:</span>
          </div>
          <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700/60">
            {speedOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => onSpeedChange(opt)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all ${
                  speed === opt
                    ? 'bg-primary text-white shadow-xs font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {opt}x
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
