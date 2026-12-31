import { GraphData, GraphVisualizerStep } from '@/types/graph';
import { VisualizerMetrics } from '@/types/visualizer';

export function generateKruskalSteps(graph: GraphData): GraphVisualizerStep[] {
  const steps: GraphVisualizerStep[] = [];
  const mstEdges = new Set<string>();
  const discardedEdges = new Set<string>();
  const visitedNodes = new Set<string>();

  let comparisons = 0;
  let updates = 0;
  let iterations = 0;
  let totalMstWeight = 0;
  const startTime = performance.now();

  // Disjoint Set (Union-Find)
  const parent: Record<string, string> = {};
  graph.nodes.forEach((n) => {
    parent[n.id] = n.id;
  });

  function find(i: string): string {
    if (parent[i] === i) return i;
    parent[i] = find(parent[i]); // Path compression
    return parent[i];
  }

  function union(i: string, j: string): boolean {
    const rootI = find(i);
    const rootJ = find(j);
    if (rootI !== rootJ) {
      parent[rootI] = rootJ;
      return true;
    }
    return false;
  }

  // Sort edges ascending by weight
  const sortedEdges = [...graph.edges].sort((a, b) => a.weight - b.weight);

  const addStep = (
    title: string,
    description: string,
    activeNode: string | null = null,
    activeEdge: string | null = null,
    codeLine: number = 1
  ) => {
    iterations++;
    const currentTime = performance.now();
    const memoryKb = +(0.2 * graph.nodes.length + 0.15 * sortedEdges.length).toFixed(2);

    const metrics: VisualizerMetrics = {
      executionTimeMs: +(currentTime - startTime).toFixed(2),
      memoryUsedKb: memoryKb,
      comparisons,
      swaps: updates,
      iterations,
    };

    steps.push({
      stepIndex: steps.length,
      explanation: {
        title,
        description,
        codeLine,
      },
      state: {
        nodes: graph.nodes,
        edges: graph.edges,
        visitedNodes: Array.from(visitedNodes),
        activeNode,
        activeEdge,
        highlightedEdges: Array.from(mstEdges),
        discardedEdges: Array.from(discardedEdges),
        dataStructureName: 'Union-Find Disjoint Set',
        dataStructureItems: Object.entries(parent).map(([child, par]) => `${child} -> ${par}`),
        traversalOrder: Array.from(visitedNodes),
        finalResultString: `MST Cost: ${totalMstWeight}`,
      },
      metrics,
    });
  };

  addStep(
    'Sort Edges by Weight',
    `Sorted all ${sortedEdges.length} edges in ascending order by weight to follow greedy paradigm.`,
    null,
    null,
    1
  );

  for (const edge of sortedEdges) {
    comparisons++;
    const rootU = find(edge.source);
    const rootV = find(edge.target);

    addStep(
      `Evaluate Edge (${edge.source}-${edge.target}, w=${edge.weight})`,
      `Checking endpoints: Find(${edge.source}) = ${rootU}, Find(${edge.target}) = ${rootV}.`,
      null,
      edge.id,
      4
    );

    if (rootU !== rootV) {
      union(edge.source, edge.target);
      mstEdges.add(edge.id);
      visitedNodes.add(edge.source);
      visitedNodes.add(edge.target);
      totalMstWeight += edge.weight;
      updates++;

      addStep(
        `Include Edge in MST (Weight +${edge.weight})`,
        `Roots differ (${rootU} ≠ ${rootV}), so no cycle is created. Added edge ${edge.id} to MST. Total Cost = ${totalMstWeight}.`,
        edge.source,
        edge.id,
        6
      );

      // Stop early if MST has (V - 1) edges
      if (mstEdges.size === graph.nodes.length - 1) {
        break;
      }
    } else {
      discardedEdges.add(edge.id);
      addStep(
        `Cycle Detected! Reject Edge (${edge.source}-${edge.target})`,
        `Both vertices belong to the same component (Root ${rootU}). Adding edge would create a cycle. Discarded.`,
        null,
        edge.id,
        8
      );
    }
  }

  addStep(
    'Kruskal MST Complete',
    `Minimum Spanning Tree construction complete with ${mstEdges.size} edges and minimum total cost of ${totalMstWeight}.`,
    null,
    null,
    10
  );

  return steps;
}
