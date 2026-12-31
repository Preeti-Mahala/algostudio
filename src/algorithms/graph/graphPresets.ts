import { GraphData } from '@/types/graph';

export const STANDARD_WEIGHTED_GRAPH: GraphData = {
  isDirected: false,
  nodes: [
    { id: 'A', label: 'A', x: 80, y: 150 },
    { id: 'B', label: 'B', x: 220, y: 70 },
    { id: 'C', label: 'C', x: 220, y: 230 },
    { id: 'D', label: 'D', x: 380, y: 70 },
    { id: 'E', label: 'E', x: 380, y: 230 },
    { id: 'F', label: 'F', x: 520, y: 150 },
  ],
  edges: [
    { id: 'e-AB', source: 'A', target: 'B', weight: 4 },
    { id: 'e-AC', source: 'A', target: 'C', weight: 2 },
    { id: 'e-BC', source: 'B', target: 'C', weight: 1 },
    { id: 'e-BD', source: 'B', target: 'D', weight: 5 },
    { id: 'e-CD', source: 'C', target: 'D', weight: 8 },
    { id: 'e-CE', source: 'C', target: 'E', weight: 10 },
    { id: 'e-DE', source: 'D', target: 'E', weight: 2 },
    { id: 'e-DF', source: 'D', target: 'F', weight: 6 },
    { id: 'e-EF', source: 'E', target: 'F', weight: 3 },
  ],
};

export const DAG_TOPO_GRAPH: GraphData = {
  isDirected: true,
  nodes: [
    { id: '5', label: '5', x: 100, y: 80 },
    { id: '4', label: '4', x: 100, y: 220 },
    { id: '2', label: '2', x: 260, y: 80 },
    { id: '0', label: '0', x: 260, y: 220 },
    { id: '3', label: '3', x: 420, y: 80 },
    { id: '1', label: '1', x: 420, y: 220 },
  ],
  edges: [
    { id: 'e-52', source: '5', target: '2', weight: 1, directed: true },
    { id: 'e-50', source: '5', target: '0', weight: 1, directed: true },
    { id: 'e-40', source: '4', target: '0', weight: 1, directed: true },
    { id: 'e-41', source: '4', target: '1', weight: 1, directed: true },
    { id: 'e-23', source: '2', target: '3', weight: 1, directed: true },
    { id: 'e-31', source: '3', target: '1', weight: 1, directed: true },
  ],
};

export const TRAVERSAL_GRAPH: GraphData = {
  isDirected: false,
  nodes: [
    { id: '0', label: '0', x: 100, y: 150 },
    { id: '1', label: '1', x: 220, y: 70 },
    { id: '2', label: '2', x: 220, y: 230 },
    { id: '3', label: '3', x: 360, y: 70 },
    { id: '4', label: '4', x: 360, y: 230 },
    { id: '5', label: '5', x: 480, y: 150 },
  ],
  edges: [
    { id: 'e-01', source: '0', target: '1', weight: 1 },
    { id: 'e-02', source: '0', target: '2', weight: 1 },
    { id: 'e-13', source: '1', target: '3', weight: 1 },
    { id: 'e-14', source: '1', target: '4', weight: 1 },
    { id: 'e-24', source: '2', target: '4', weight: 1 },
    { id: 'e-35', source: '3', target: '5', weight: 1 },
    { id: 'e-45', source: '4', target: '5', weight: 1 },
  ],
};
