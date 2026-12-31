import { BaseVisualizerStep } from './visualizer';

export interface KnapsackItem {
  id: number;
  name: string;
  weight: number;
  value: number;
}

export interface KnapsackStepState {
  type: 'knapsack';
  items: KnapsackItem[];
  capacity: number;
  dpTable: number[][];
  currentRow: number;
  currentCol: number;
  highlightedCells: { r: number; c: number; role?: 'current' | 'exclude' | 'include' | 'updated' }[];
  selectedItemIds?: number[];
  formulaText?: string;
  finalMaxValue?: number;
}

export interface MatrixStepState {
  type: 'matrix';
  vertices: string[];
  matrix: (number | string)[]; // 2D flattened or 2D array: (number | string)[][]
  matrix2D: (number | string)[][];
  k: number | null;
  i: number | null;
  j: number | null;
  highlightedCells: { r: number; c: number; role?: 'current' | 'row-k' | 'col-k' | 'updated' }[];
  formulaText?: string;
  isBooleanMatrix?: boolean;
}

export type DPVisualizerStep = BaseVisualizerStep<KnapsackStepState | MatrixStepState>;
