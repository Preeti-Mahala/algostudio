import { GraphData, GraphVisualizerStep } from '@/types/graph';
import { VisualizerMetrics } from '@/types/visualizer';

export function generatePrimSteps(graph: GraphData, startNodeId: string = graph.nodes[0]?.id || 'A'): GraphVisualizerStep[] {
  const steps: GraphVisualizerStep[] = [];
  const inMst = new Set<string>([startNodeId]);
  const mstEdges = new Set<string>();

  let comparisons = 0;
  let updates = 0;
  let iterations = 0;
  let totalCost = 0;
  const startTime = performance.now();

  const addStep = (
    title: string,
    description: string,
    activeNode: string | null = null,
    activeEdge: string | null = null,
    codeLine: number = 1
  ) => {
    iterations++;
    const currentTime = performance.now();
    const memoryKb = +(0.2 * graph.nodes.length + 0.1 * mstEdges.size).toFixed(2);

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
        visitedNodes: Array.from(inMst),
        activeNode,
        activeEdge,
        highlightedEdges: Array.from(mstEdges),
        dataStructureName: 'Growing MST Cut Set',
        dataStructureItems: Array.from(inMst).map((node) => `Node ${node} ∈ MST`),
        traversalOrder: Array.from(inMst),
        finalResultString: `MST Cost: ${totalCost}`,
      },
      metrics,
    });
  };

  addStep(
    `Initialize Prim's from Vertex ${startNodeId}`,
    `Seeded growing Minimum Spanning Tree with root vertex ${startNodeId}.`,
    startNodeId,
    null,
    1
  );

  while (inMst.size < graph.nodes.length) {
    let minEdge: typeof graph.edges[0] | null = null;
    let minWeight = Infinity;
    let targetNode: string | null = null;

    // Scan all cut edges crossing the boundary between inMst and outside
    for (const edge of graph.edges) {
      const uIn = inMst.has(edge.source);
      const vIn = inMst.has(edge.target);

      // Edge must have exactly one endpoint in inMst
      if ((uIn && !vIn) || (!uIn && vIn)) {
        comparisons++;
        if (edge.weight < minWeight) {
          minWeight = edge.weight;
          minEdge = edge;
          targetNode = uIn ? edge.target : edge.source;
        }
      }
    }

    if (!minEdge || !targetNode) {
      // Graph is disconnected
      break;
    }

    addStep(
      `Selected Min Cut Edge (${minEdge.source}-${minEdge.target}, w=${minEdge.weight})`,
      `Greedily picked minimum weight edge crossing cut boundary to add vertex ${targetNode}.`,
      targetNode,
      minEdge.id,
      4
    );

    inMst.add(targetNode);
    mstEdges.add(minEdge.id);
    totalCost += minEdge.weight;
    updates++;

    addStep(
      `Vertex ${targetNode} Added to MST`,
      `Included node ${targetNode} and edge ${minEdge.id} into MST. Current spanning tree cost = ${totalCost}.`,
      targetNode,
      minEdge.id,
      6
    );
  }

  addStep(
    "Prim's MST Complete",
    `Spanning tree covers all ${inMst.size} vertices with total minimum weight = ${totalCost}.`,
    null,
    null,
    8
  );

  return steps;
}
