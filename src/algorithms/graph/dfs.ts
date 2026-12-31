import { GraphData, GraphVisualizerStep } from '@/types/graph';
import { VisualizerMetrics } from '@/types/visualizer';

export function generateDFSSteps(graph: GraphData, startNodeId: string = graph.nodes[0]?.id || '0'): GraphVisualizerStep[] {
  const steps: GraphVisualizerStep[] = [];
  const visited = new Set<string>();
  const callStack: string[] = [];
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
    const memoryKb = +(0.2 * graph.nodes.length + 0.1 * callStack.length).toFixed(2);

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
        dataStructureName: 'Recursive Call Stack',
        dataStructureItems: [...callStack],
        traversalOrder: [...traversalOrder],
      },
      metrics,
    });
  };

  const adj = new Map<string, { neighbor: string; edgeId: string }[]>();
  graph.nodes.forEach((n) => adj.set(n.id, []));
  graph.edges.forEach((e) => {
    adj.get(e.source)?.push({ neighbor: e.target, edgeId: e.id });
    if (!graph.isDirected) {
      adj.get(e.target)?.push({ neighbor: e.source, edgeId: e.id });
    }
  });

  addStep('Initialize DFS', `Ready to begin Depth First Search from root vertex ${startNodeId}.`, null, null, 1);

  function dfs(nodeId: string, parentEdgeId: string | null = null) {
    visited.add(nodeId);
    callStack.push(nodeId);
    traversalOrder.push(nodeId);
    if (parentEdgeId) highlightedEdges.add(parentEdgeId);
    updates++;

    addStep(
      `Push to Stack: dfs(${nodeId})`,
      `Visited node ${nodeId}. Pushed onto call stack and exploring depth-first.`,
      nodeId,
      parentEdgeId,
      3
    );

    const neighbors = adj.get(nodeId) || [];
    for (const { neighbor, edgeId } of neighbors) {
      comparisons++;
      if (!visited.has(neighbor)) {
        addStep(
          `Branch into Unvisited Neighbor ${neighbor}`,
          `Traversing edge from ${nodeId} to unvisited node ${neighbor}.`,
          nodeId,
          edgeId,
          6
        );
        dfs(neighbor, edgeId);
      } else {
        addStep(
          `Neighbor ${neighbor} Already Visited`,
          `Edge leads to already visited node ${neighbor}. Backtracking / skipping.`,
          nodeId,
          edgeId,
          8
        );
      }
    }

    // Backtrack / Pop from stack
    callStack.pop();
    addStep(
      `Backtrack from Node ${nodeId}`,
      `Completed exploration of all branches for ${nodeId}. Popped from recursive call stack.`,
      nodeId,
      null,
      10
    );
  }

  dfs(startNodeId);

  addStep(
    'DFS Traversal Complete',
    `Depth First Search complete. Explored sequence: [${traversalOrder.join(' -> ')}].`,
    null,
    null,
    12
  );

  return steps;
}
