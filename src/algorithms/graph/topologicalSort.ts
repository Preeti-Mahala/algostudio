import { GraphData, GraphVisualizerStep } from '@/types/graph';
import { VisualizerMetrics } from '@/types/visualizer';

export function generateTopologicalSortSteps(graph: GraphData): GraphVisualizerStep[] {
  const steps: GraphVisualizerStep[] = [];
  const inDegree: Record<string, number> = {};
  const queue: string[] = [];
  const topoOrder: string[] = [];
  const processedEdges = new Set<string>();

  let comparisons = 0;
  let updates = 0;
  let iterations = 0;
  const startTime = performance.now();

  // Initialize in-degrees to 0
  graph.nodes.forEach((n) => {
    inDegree[n.id] = 0;
  });

  // Calculate in-degree for each node
  graph.edges.forEach((e) => {
    inDegree[e.target] = (inDegree[e.target] || 0) + 1;
  });

  const addStep = (
    title: string,
    description: string,
    activeNode: string | null = null,
    activeEdge: string | null = null,
    codeLine: number = 1
  ) => {
    iterations++;
    const currentTime = performance.now();
    const memoryKb = +(0.2 * graph.nodes.length + 0.1 * queue.length).toFixed(2);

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
        visitedNodes: [...topoOrder],
        activeNode,
        activeEdge,
        highlightedEdges: Array.from(processedEdges),
        inDegrees: { ...inDegree },
        dataStructureName: 'Zero In-Degree Queue',
        dataStructureItems: queue.map((node) => `Node ${node}`),
        traversalOrder: [...topoOrder],
        finalResultString: `Order: [${topoOrder.join(' -> ')}]`,
      },
      metrics,
    });
  };

  addStep(
    "Initialize In-Degrees (Kahn's Algorithm)",
    `Computed initial incoming edge count (in-degrees) for all ${graph.nodes.length} vertices in the DAG.`,
    null,
    null,
    1
  );

  // Enqueue all nodes with in-degree 0
  graph.nodes.forEach((n) => {
    comparisons++;
    if (inDegree[n.id] === 0) {
      queue.push(n.id);
      updates++;
      addStep(
        `Enqueue Node ${n.id} (In-degree = 0)`,
        `Vertex ${n.id} has no prerequisite dependencies (in-degree 0). Enqueued for processing.`,
        n.id,
        null,
        3
      );
    }
  });

  // Process queue
  while (queue.length > 0) {
    const u = queue.shift()!;
    topoOrder.push(u);
    updates++;

    addStep(
      `Append Node ${u} to Topological Order`,
      `Removed ${u} from queue and added to linear dependency ordering: [${topoOrder.join(', ')}].`,
      u,
      null,
      5
    );

    // Find outgoing edges from u
    const outgoing = graph.edges.filter((e) => e.source === u);

    for (const edge of outgoing) {
      const v = edge.target;
      inDegree[v]--;
      processedEdges.add(edge.id);
      updates++;

      addStep(
        `Decrement In-Degree: Node ${v} -> ${inDegree[v]}`,
        `Satisfied dependency along edge (${u} -> ${v}). Decremented inDegree[${v}] to ${inDegree[v]}.`,
        v,
        edge.id,
        7
      );

      if (inDegree[v] === 0) {
        queue.push(v);
        updates++;
        addStep(
          `Node ${v} Has Zero Dependencies: Enqueue`,
          `All prerequisites for vertex ${v} are now satisfied (in-degree = 0). Pushed to queue.`,
          v,
          edge.id,
          9
        );
      }
    }
  }

  const isCycle = topoOrder.length !== graph.nodes.length;

  addStep(
    isCycle ? 'Cycle Detected!' : 'Topological Sort Complete',
    isCycle
      ? 'The graph contains at least one directed cycle! Topological ordering is only possible for DAGs.'
      : `Valid topological ordering resolved: [${topoOrder.join(' -> ')}].`,
    null,
    null,
    12
  );

  return steps;
}
