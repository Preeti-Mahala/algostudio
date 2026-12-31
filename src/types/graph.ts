import { BaseVisualizerStep } from './visualizer';

export interface GraphNode {
  id: string;
  label: string;
  x: number;
  y: number;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  weight: number;
  directed?: boolean;
}

export interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
  isDirected: boolean;
}

export interface GraphStepState {
  nodes: GraphNode[];
  edges: GraphEdge[];
  visitedNodes: string[];
  activeNode: string | null;
  activeEdge: string | null;
  highlightedEdges: string[]; // Edges in MST or Shortest Path
  discardedEdges?: string[]; // Cycle edges
  distances?: Record<string, number>; // For Dijkstra
  previousNodes?: Record<string, string | null>; // For Dijkstra path tracing
  dataStructureName?: string; // 'Queue' | 'Call Stack' | 'Priority Queue' | 'In-Degree Table'
  dataStructureItems?: string[]; // Contents of Queue, Stack, etc.
  inDegrees?: Record<string, number>; // For Topological Sort
  traversalOrder: string[];
  finalResultString?: string;
}

export type GraphVisualizerStep = BaseVisualizerStep<GraphStepState>;
