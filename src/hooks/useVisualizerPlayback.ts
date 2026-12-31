import { useState, useEffect, useRef, useCallback } from 'react';
import { PlaybackStatus, BaseVisualizerStep, VisualizerMetrics } from '@/types/visualizer';

interface UseVisualizerPlaybackProps<TStep extends BaseVisualizerStep> {
  steps: TStep[];
  initialSpeed?: number; // 1 = 1x, 2 = 2x, etc.
  onComplete?: () => void;
}

export function useVisualizerPlayback<TStep extends BaseVisualizerStep>({
  steps,
  initialSpeed = 1,
  onComplete,
}: UseVisualizerPlaybackProps<TStep>) {
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [status, setStatus] = useState<PlaybackStatus>('IDLE');
  const [speed, setSpeed] = useState<number>(initialSpeed);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const totalSteps = steps.length;
  const currentStep = steps[currentStepIndex] || null;

  // Base tick delay: 600ms at 1x speed
  const stepDelayMs = Math.max(50, Math.round(600 / speed));

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const pause = useCallback(() => {
    clearTimer();
    setStatus('PAUSED');
  }, [clearTimer]);

  const stepForward = useCallback(() => {
    if (totalSteps === 0) return;
    setCurrentStepIndex((prev) => {
      if (prev >= totalSteps - 1) {
        setStatus('COMPLETED');
        if (onComplete) onComplete();
        return prev;
      }
      return prev + 1;
    });
  }, [totalSteps, onComplete]);

  const stepBackward = useCallback(() => {
    clearTimer();
    setStatus('PAUSED');
    setCurrentStepIndex((prev) => Math.max(0, prev - 1));
  }, [clearTimer]);

  const jumpToStep = useCallback((index: number) => {
    clearTimer();
    setStatus('PAUSED');
    const clampedIndex = Math.max(0, Math.min(index, totalSteps - 1));
    setCurrentStepIndex(clampedIndex);
    if (clampedIndex === totalSteps - 1) {
      setStatus('COMPLETED');
    }
  }, [totalSteps, clearTimer]);

  const reset = useCallback(() => {
    clearTimer();
    setCurrentStepIndex(0);
    setStatus('IDLE');
  }, [clearTimer]);

  const play = useCallback(() => {
    if (totalSteps === 0) return;
    if (currentStepIndex >= totalSteps - 1) {
      // If at end, start from beginning
      setCurrentStepIndex(0);
    }
    setStatus('PLAYING');
  }, [totalSteps, currentStepIndex]);

  // Main playback loop
  useEffect(() => {
    if (status === 'PLAYING') {
      if (currentStepIndex >= totalSteps - 1) {
        setStatus('COMPLETED');
        if (onComplete) onComplete();
        return;
      }

      timerRef.current = setTimeout(() => {
        stepForward();
      }, stepDelayMs);

      return () => {
        if (timerRef.current) clearTimeout(timerRef.current);
      };
    }
  }, [status, currentStepIndex, totalSteps, stepDelayMs, stepForward, onComplete]);

  // When steps update (e.g. input changed and regenerated)
  useEffect(() => {
    reset();
  }, [steps, reset]);

  // Current metrics
  const currentMetrics: VisualizerMetrics = currentStep?.metrics || {
    executionTimeMs: 0,
    memoryUsedKb: 0,
    comparisons: 0,
    swaps: 0,
    iterations: 0,
  };

  return {
    currentStepIndex,
    totalSteps,
    currentStep,
    status,
    speed,
    currentMetrics,
    play,
    pause,
    stepForward,
    stepBackward,
    jumpToStep,
    reset,
    setSpeed,
    isFirstStep: currentStepIndex === 0,
    isLastStep: currentStepIndex >= totalSteps - 1,
  };
}
