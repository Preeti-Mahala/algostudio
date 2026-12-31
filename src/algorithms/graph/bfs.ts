import { GraphData, GraphVisualizerStep } from '@/types/graph';
import { VisualizerMetrics } from '@/types/visualizer';

export function generateBFSSteps(graph: GraphData, startNodeId: string = graph.nodes[0]?.id || '0'): GraphVisualizerStep[] {
  const steps: GraphVisualizerStep[] = [];
  const visited = new Set<string>();
  const queue: string[] = [];
  const traversalOrder: string[] = [];
  const highlightedEdges = new Set<string>();

  let comparisons = 0;
  let updates = 0;
  let iterations = 0;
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
        visitedNodes: Array.from(visited),
        activeNode,
        activeEdge,
        highlightedEdges: Array.from(highlightedEdges),
        dataStructureName: 'FIFO Queue',
        dataStructureItems: [...queue],
        traversalOrder: [...traversalOrder],
      },
      metrics,
    });
  };

  // Build adjacency list
  const adj = new Map<string, { neighbor: string; edgeId: string }[]>();
  graph.nodes.forEach((n) => adj.set(n.id, []));
  graph.edges.forEach((e) => {
    adj.get(e.source)?.push({ neighbor: e.target, edgeId: e.id });
    if (!graph.isDirected) {
      adj.get(e.target)?.push({ neighbor: e.source, edgeId: e.id });
    }
  });

  addStep('Initialize BFS', `Ready to begin Breadth First Search starting from root vertex ${startNodeId}.`, null, null, 1);

  // Push start node
  visited.add(startNodeId);
  queue.push(startNodeId);
  traversalOrder.push(startNodeId);
  updates++;

  addStep(
    `Enqueue Root Node ${startNodeId}`,
    `Marked start node ${startNodeId} as visited and pushed to FIFO queue.`,
    startNodeId,
    null,
    3
  );

  while (queue.length > 0) {
    const current = queue.shift()!;
    updates++;

    addStep(
      `Dequeue Node ${current}`,
      `Dequeued vertex ${current} from front of queue to explore all unvisited neighbors.`,
      current,
      null,
      5
    );

    const neighbors = adj.get(current) || [];
    for (const { neighbor, edgeId } of neighbors) {
      comparisons++;
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
        traversalOrder.push(neighbor);
        highlightedEdges.add(edgeId);
        updates++;

        addStep(
          `Visit Neighbor ${neighbor}`,
          `Discovered unvisited neighbor ${neighbor} via edge ${edgeId}. Marked visited and pushed to queue.`,
          neighbor,
          edgeId,
          8
        );
      } else {
        addStep(
          `Skip Already Visited Node ${neighbor}`,
          `Neighbor ${neighbor} is already visited. Ignoring cycle.`,
          current,
          edgeId,
          10
        );
      }
    }
  }

  addStep(
    'BFS Traversal Complete',
    `Breadth First Search complete. All reachable vertices explored in level order: [${traversalOrder.join(' -> ')}].`,
    null,
    null,
    12
  );

  return steps;
}
