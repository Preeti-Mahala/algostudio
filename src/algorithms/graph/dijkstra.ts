import { GraphData, GraphVisualizerStep } from '@/types/graph';
import { VisualizerMetrics } from '@/types/visualizer';

export function generateDijkstraSteps(graph: GraphData, startNodeId: string = graph.nodes[0]?.id || 'A', targetNodeId?: string): GraphVisualizerStep[] {
  const steps: GraphVisualizerStep[] = [];
  const visited = new Set<string>();
  const distances: Record<string, number> = {};
  const previous: Record<string, string | null> = {};
  const highlightedEdges = new Set<string>();

  let comparisons = 0;
  let updates = 0;
  let iterations = 0;
  const startTime = performance.now();

  // Initialize distances
  graph.nodes.forEach((n) => {
    distances[n.id] = n.id === startNodeId ? 0 : Infinity;
    previous[n.id] = null;
  });

  const pq: { id: string; dist: number }[] = [{ id: startNodeId, dist: 0 }];

  const addStep = (
    title: string,
    description: string,
    activeNode: string | null = null,
    activeEdge: string | null = null,
    codeLine: number = 1
  ) => {
    iterations++;
    const currentTime = performance.now();
    const memoryKb = +(0.25 * graph.nodes.length + 0.1 * pq.length).toFixed(2);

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
        visitedNodes: Array.from(visited),
        activeNode,
        activeEdge,
        highlightedEdges: Array.from(highlightedEdges),
        distances: { ...distances },
        previousNodes: { ...previous },
        dataStructureName: 'Priority Queue (Min-Heap)',
        dataStructureItems: pq.map((item) => `${item.id}: ${item.dist === Infinity ? '∞' : item.dist}`),
        traversalOrder: Array.from(visited),
      },
      metrics,
    });
  };

  // Build adjacency
  const adj = new Map<string, { neighbor: string; weight: number; edgeId: string }[]>();
  graph.nodes.forEach((n) => adj.set(n.id, []));
  graph.edges.forEach((e) => {
    adj.get(e.source)?.push({ neighbor: e.target, weight: e.weight, edgeId: e.id });
    if (!graph.isDirected) {
      adj.get(e.target)?.push({ neighbor: e.source, weight: e.weight, edgeId: e.id });
    }
  });

  addStep(
    'Initialize Dijkstra Distances',
    `Set distance to source ${startNodeId} = 0, and all other vertices to ∞.`,
    startNodeId,
    null,
    1
  );

  while (pq.length > 0) {
    // Sort to simulate Min-Priority Queue
    pq.sort((a, b) => a.dist - b.dist);
    const { id: u, dist: d } = pq.shift()!;

    if (visited.has(u)) continue;
    visited.add(u);
    updates++;

    addStep(
      `Extract Min Node ${u} (dist = ${d})`,
      `Extracted vertex ${u} with minimum distance ${d} from Priority Queue. Settling optimal shortest distance.`,
      u,
      null,
      4
    );

    const neighbors = adj.get(u) || [];
    for (const { neighbor: v, weight, edgeId } of neighbors) {
      if (visited.has(v)) continue;

      comparisons++;
      const newDist = distances[u] + weight;

      addStep(
        `Examine Edge (${u} -> ${v}, w = ${weight})`,
        `Checking if path through ${u} (${distances[u]} + ${weight} = ${newDist}) is shorter than current dist[${v}] (${distances[v] === Infinity ? '∞' : distances[v]}).`,
        u,
        edgeId,
        6
      );

      if (newDist < distances[v]) {
        distances[v] = newDist;
        previous[v] = u;
        pq.push({ id: v, dist: newDist });
        updates++;

        addStep(
          `Relax Edge: Update dist[${v}] = ${newDist}`,
          `Found shorter path to ${v}! Updated dist[${v}] to ${newDist} and updated Priority Queue.`,
          v,
          edgeId,
          8
        );
      }
    }
  }

  // Construct shortest path tree or path to target
  graph.nodes.forEach((n) => {
    const p = previous[n.id];
    if (p) {
      const edge = graph.edges.find(
        (e) => (e.source === p && e.target === n.id) || (!graph.isDirected && e.source === n.id && e.target === p)
      );
      if (edge) highlightedEdges.add(edge.id);
    }
  });

  const target = targetNodeId || graph.nodes[graph.nodes.length - 1]?.id;
  const targetDist = distances[target];

  addStep(
    'Dijkstra Complete',
    `Shortest paths from source ${startNodeId} computed. Distance to ${target}: ${targetDist === Infinity ? 'Unreachable' : targetDist}.`,
    null,
    null,
    10
  );

  return steps;
}
