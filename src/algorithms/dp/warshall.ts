import { MatrixStepState, DPVisualizerStep } from '@/types/dp';
import { VisualizerMetrics } from '@/types/visualizer';

export function generateWarshallSteps(
  vertices: string[],
  initialAdjacencyMatrix: number[][]
): DPVisualizerStep[] {
  const steps: DPVisualizerStep[] = [];
  const V = vertices.length;
  
  // Clone matrix
  const R: number[][] = initialAdjacencyMatrix.map((row) => [...row]);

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
    const memoryKb = +(0.15 * V * V).toFixed(2);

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
      matrix: R.flat(),
      matrix2D: R.map((row) => [...row]),
      k,
      i,
      j,
      highlightedCells,
      formulaText,
      isBooleanMatrix: true,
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
    'Initial Reachability Matrix R(0)',
    'Loaded initial direct adjacency boolean matrix. R[i][j] = 1 if a direct edge exists from i to j, else 0.',
    null,
    null,
    null,
    [],
    'R(k)[i][j] = R(k-1)[i][j] || (R(k-1)[i][k] && R(k-1)[k][j])',
    1
  );

  // Triple loop for Warshall
  for (let k = 0; k < V; k++) {
    const kLabel = vertices[k];

    addStep(
      `Intermediate Vertex k = ${k} (${kLabel})`,
      `Testing if paths can be routed through intermediate vertex ${kLabel} to connect pairs.`,
      k,
      null,
      null,
      [],
      `Analyzing paths through vertex ${kLabel}`,
      3
    );

    for (let i = 0; i < V; i++) {
      for (let j = 0; j < V; j++) {
        comparisons++;
        const currentVal = R[i][j];
        const pathThroughK = R[i][k] === 1 && R[k][j] === 1;

        if (currentVal === 0 && pathThroughK) {
          R[i][j] = 1;
          updates++;

          addStep(
            `New Reachability Discovered: ${vertices[i]} ➔ ${vertices[j]}`,
            `Direct edge was missing, but vertex ${vertices[i]} can reach ${kLabel} (R[${i}][${k}]=1) and ${kLabel} can reach ${vertices[j]} (R[${k}][${j}]=1). Set R[${i}][${j}] = 1!`,
            k,
            i,
            j,
            [
              { r: i, c: j, role: 'current' },
              { r: i, c: k, role: 'row-k' },
              { r: k, c: j, role: 'col-k' },
            ],
            `R[${i}][${j}] = 0 || (R[${i}][${k}] && R[${k}][${j}]) = 1`,
            6
          );
        }
      }
    }
  }

  addStep(
    'Warshall Transitive Closure Complete',
    `Computed final transitive closure matrix. 1 indicates vertex i can reach vertex j through any chain of intermediate nodes.`,
    null,
    null,
    null,
    [],
    'Transitive Closure Finalized',
    8
  );

  return steps;
}
