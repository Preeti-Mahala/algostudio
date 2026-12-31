import { MatrixStepState, DPVisualizerStep } from '@/types/dp';
import { VisualizerMetrics } from '@/types/visualizer';

export const INF = 999; // Sentinel infinity value for display

export function generateFloydWarshallSteps(
  vertices: string[],
  initialDistanceMatrix: number[][]
): DPVisualizerStep[] {
  const steps: DPVisualizerStep[] = [];
  const V = vertices.length;
  
  // Clone matrix
  const D: number[][] = initialDistanceMatrix.map((row) => [...row]);

  let comparisons = 0;
  let updates = 0;
  let iterations = 0;
  const startTime = performance.now();

  const addStep = (
    title: string,
    description: string,
    k: number | null,
    i: number | null,
    j: number | null,
    highlightedCells: { r: number; c: number; role?: 'current' | 'row-k' | 'col-k' | 'updated' }[] = [],
    formulaText?: string,
    codeLine: number = 1
  ) => {
    iterations++;
    const currentTime = performance.now();
    const memoryKb = +(0.2 * V * V).toFixed(2);

    const metrics: VisualizerMetrics = {
      executionTimeMs: +(currentTime - startTime).toFixed(2),
      memoryUsedKb: memoryKb,
      comparisons,
      swaps: updates,
      iterations,
    };

    const state: MatrixStepState = {
      type: 'matrix',
      vertices,
      matrix: D.flat(),
      matrix2D: D.map((row) => [...row]),
      k,
      i,
      j,
      highlightedCells,
      formulaText,
      isBooleanMatrix: false,
    };

    steps.push({
      stepIndex: steps.length,
      explanation: {
        title,
        description,
        codeLine,
      },
      state,
      metrics,
    });
  };

  addStep(
    'Initial Distance Matrix D(0)',
    'Loaded initial direct edge distance matrix. D[i][j] = weight of direct edge, 0 on diagonals, and ∞ if no direct edge exists.',
    null,
    null,
    null,
    [],
    'D(k)[i][j] = min(D(k-1)[i][j], D(k-1)[i][k] + D(k-1)[k][j])',
    1
  );

  // Triple loop for Floyd-Warshall
  for (let k = 0; k < V; k++) {
    const kLabel = vertices[k];

    addStep(
      `Evaluating Intermediate Vertex k = ${k} (${kLabel})`,
      `Testing if routing paths through vertex ${kLabel} provides a shorter path between any pair of vertices.`,
      k,
      null,
      null,
      [],
      `Intermediate Pivot = ${kLabel}`,
      3
    );

    for (let i = 0; i < V; i++) {
      for (let j = 0; j < V; j++) {
        if (i === j) continue;

        comparisons++;
        const currentDist = D[i][j];
        const distIK = D[i][k];
        const distKJ = D[k][j];

        if (distIK !== INF && distKJ !== INF) {
          const pathViaK = distIK + distKJ;

          if (pathViaK < currentDist) {
            D[i][j] = pathViaK;
            updates++;

            const oldDistStr = currentDist === INF ? '∞' : currentDist;

            addStep(
              `Shorter Path Found: ${vertices[i]} ➔ ${vertices[j]}`,
              `Routing through vertex ${kLabel} is shorter! D[${vertices[i]}][${vertices[j]}] decreased from ${oldDistStr} to ${pathViaK} (${distIK} + ${distKJ}).`,
              k,
              i,
              j,
              [
                { r: i, c: j, role: 'current' },
                { r: i, c: k, role: 'row-k' },
                { r: k, c: j, role: 'col-k' },
              ],
              `D[${i}][${j}] = min(${oldDistStr}, ${distIK} + ${distKJ}) = ${pathViaK}`,
              7
            );
          }
        }
      }
    }
  }

  addStep(
    'Floyd-Warshall All-Pairs Matrix Complete',
    `Computed shortest distances between every possible pair of vertices in the graph.`,
    null,
    null,
    null,
    [],
    'All-Pairs Shortest Paths Finalized',
    10
  );

  return steps;
}
