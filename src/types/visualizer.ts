export type PlaybackStatus = 'IDLE' | 'PLAYING' | 'PAUSED' | 'COMPLETED';

export interface VisualizerMetrics {
  executionTimeMs: number;
  memoryUsedKb: number;
  comparisons: number;
  swaps: number;
  iterations: number;
  customOutputs?: Record<string, string | number | boolean | number[] | string[]>;
}

export interface StepExplanation {
  title: string;
  description: string;
  codeLine?: number;
  details?: string;
}

export interface BaseVisualizerStep<TState = any> {
  stepIndex: number;
  explanation: StepExplanation;
  state: TState;
  metrics: VisualizerMetrics;
  highlightedIndices?: number[];
  secondaryIndices?: number[];
  sortedIndices?: number[];
  pivotIndex?: number | null;
}

export interface ArrayVisualizerState {
  array: number[];
  comparingIndices: number[];
  swappingIndices: number[];
  pivotIndex: number | null;
  sortedIndices: number[];
  subArrayRange?: [number, number];
}
