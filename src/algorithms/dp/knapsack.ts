import { KnapsackItem, KnapsackStepState, DPVisualizerStep } from '@/types/dp';
import { VisualizerMetrics } from '@/types/visualizer';

export function generateKnapsackSteps(
  items: KnapsackItem[],
  capacity: number
): DPVisualizerStep[] {
  const steps: DPVisualizerStep[] = [];
  const n = items.length;
  
  // Initialize (n + 1) x (capacity + 1) DP table with 0
  const dp: number[][] = Array.from({ length: n + 1 }, () =>
    Array.from({ length: capacity + 1 }, () => 0)
  );

  let comparisons = 0;
  let updates = 0;
  let iterations = 0;
  const startTime = performance.now();

  const addStep = (
    title: string,
    description: string,
    currentRow: number,
    currentCol: number,
    highlightedCells: { r: number; c: number; role?: 'current' | 'exclude' | 'include' | 'updated' }[] = [],
    formulaText?: string,
    codeLine: number = 1,
    selectedItemIds?: number[]
  ) => {
    iterations++;
    const currentTime = performance.now();
    const memoryKb = +(0.2 * n * capacity + 0.1 * n).toFixed(2);

    const metrics: VisualizerMetrics = {
      executionTimeMs: +(currentTime - startTime).toFixed(2),
      memoryUsedKb: memoryKb,
      comparisons,
      swaps: updates,
      iterations,
    };

    const state: KnapsackStepState = {
      type: 'knapsack',
      items,
      capacity,
      dpTable: dp.map((row) => [...row]),
      currentRow,
      currentCol,
      highlightedCells,
      formulaText,
      selectedItemIds,
      finalMaxValue: dp[n][capacity],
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
    'Initialize 2D DP Table',
    `Created DP table of size (${n + 1} items × ${capacity + 1} capacities) initialized with base case zeros.`,
    0,
    0,
    [],
    'dp[i][w] = maximum profit using a subset of first i items with max weight w',
    1
  );

  for (let i = 1; i <= n; i++) {
    const item = items[i - 1];

    for (let w = 1; w <= capacity; w++) {
      comparisons++;
      if (item.weight <= w) {
        const excludeVal = dp[i - 1][w];
        const includeVal = item.value + dp[i - 1][w - item.weight];
        const chosenVal = Math.max(excludeVal, includeVal);

        dp[i][w] = chosenVal;
        updates++;

        addStep(
          `Evaluating Item ${item.id} (${item.name}) at Capacity ${w}`,
          `Item weight (${item.weight}) ≤ capacity (${w}). Comparing Exclude (dp[${i - 1}][${w}] = ${excludeVal}) vs. Include (${item.value} + dp[${i - 1}][${w - item.weight}] = ${includeVal}). Result: ${chosenVal}.`,
          i,
          w,
          [
            { r: i, c: w, role: 'current' },
            { r: i - 1, c: w, role: 'exclude' },
            { r: i - 1, c: w - item.weight, role: 'include' },
          ],
          `dp[${i}][${w}] = max(${excludeVal}, ${item.value} + ${dp[i - 1][w - item.weight]}) = ${chosenVal}`,
          5
        );
      } else {
        dp[i][w] = dp[i - 1][w];
        updates++;

        addStep(
          `Item ${item.id} Exceeds Capacity ${w}`,
          `Item weight (${item.weight}) > current capacity (${w}). Cannot include item ${item.name}. Inherited value from row above: ${dp[i - 1][w]}.`,
          i,
          w,
          [
            { r: i, c: w, role: 'current' },
            { r: i - 1, c: w, role: 'exclude' },
          ],
          `dp[${i}][${w}] = dp[${i - 1}][${w}] = ${dp[i - 1][w]}`,
          8
        );
      }
    }
  }

  // Backtracking to find chosen items
  const selected: number[] = [];
  let currW = capacity;
  for (let i = n; i > 0; i--) {
    if (dp[i][currW] !== dp[i - 1][currW]) {
      selected.push(items[i - 1].id);
      currW -= items[i - 1].weight;
    }
  }

  addStep(
    'Optimal Value Found: Backtracking Items',
    `Optimal maximum profit is ${dp[n][capacity]}. Backtracking shows selected items: [${selected.map((id) => `Item ${id}`).join(', ')}].`,
    n,
    capacity,
    [{ r: n, c: capacity, role: 'updated' }],
    `Optimal Maximum Value: ${dp[n][capacity]}`,
    12,
    selected
  );

  return steps;
}
