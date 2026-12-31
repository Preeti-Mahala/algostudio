export type AlgorithmCategory = 
  | 'Sorting'
  | 'Graph'
  | 'Dynamic Programming'
  | 'Greedy'
  | 'Divide & Conquer'
  | 'Backtracking'
  | 'Searching';

export type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';

export interface ComplexityInfo {
  timeBest: string;
  timeAverage: string;
  timeWorst: string;
  spaceComplexity: string;
}

export interface CodeSnippets {
  c: string;
  cpp: string;
  java: string;
  python: string;
  javascript: string;
}

export interface AlgorithmMetadata {
  id: string;
  name: string;
  category: AlgorithmCategory;
  difficulty: DifficultyLevel;
  shortDescription: string;
  timeComplexity: string;
  spaceComplexity: string;
  tags: string[];
  iconName: string;
  route: string;
}

export interface VisualizationStep {
  stepIndex: number;
  description: string;
  codeLine?: number;
  highlightIndices?: number[];
  swapIndices?: number[];
  pivotIndex?: number[];
  stateSnapshot: any;
  customData?: Record<string, any>;
}

export interface ExecutionMetrics {
  executionTimeMs: number;
  memoryKb: number;
  comparisons: number;
  swaps: number;
  iterations: number;
}
