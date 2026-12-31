import { BaseVisualizerStep, VisualizerMetrics } from '@/types/visualizer';

export interface SortingStepState {
  array: number[];
  comparingIndices: number[];
  swappingIndices: number[];
  pivotIndex: number | null;
  sortedIndices: number[];
  subArrayRange?: [number, number];
}

export type SortingVisualizerStep = BaseVisualizerStep<SortingStepState>;

export function generateQuickSortSteps(initialArray: number[]): SortingVisualizerStep[] {
  const steps: SortingVisualizerStep[] = [];
  const arr = [...initialArray];
  const sortedSet = new Set<number>();
  
  let comparisons = 0;
  let swaps = 0;
  let iterations = 0;
  const startTime = performance.now();

  const addStep = (
    title: string,
    description: string,
    options: {
      codeLine?: number;
      details?: string;
      comparing?: number[];
      swapping?: number[];
      pivot?: number | null;
      range?: [number, number];
    } = {}
  ) => {
    iterations++;
    const currentTime = performance.now();
    
    // Estimate memory: base array + call stack + metadata (~0.12 KB per element)
    const memoryKb = +(0.15 * arr.length + 0.05 * (options.range ? 2 : 1)).toFixed(2);

    const metrics: VisualizerMetrics = {
      executionTimeMs: +(currentTime - startTime).toFixed(2),
      memoryUsedKb: memoryKb,
      comparisons,
      swaps,
      iterations,
    };

    steps.push({
      stepIndex: steps.length,
      explanation: {
        title,
        description,
        codeLine: options.codeLine,
        details: options.details,
      },
      state: {
        array: [...arr],
        comparingIndices: options.comparing || [],
        swappingIndices: options.swapping || [],
        pivotIndex: options.pivot !== undefined ? options.pivot : null,
        sortedIndices: Array.from(sortedSet),
        subArrayRange: options.range,
      },
      metrics,
      highlightedIndices: options.comparing,
      secondaryIndices: options.swapping,
      sortedIndices: Array.from(sortedSet),
      pivotIndex: options.pivot,
    });
  };

  // Initial step
  addStep('Initial Array State', 'Loaded initial unsorted array into memory. Ready to begin Quick Sort partition recursion.', {
    codeLine: 1,
  });

  function quickSort(low: number, high: number) {
    if (low > high) return;

    if (low === high) {
      sortedSet.add(low);
      addStep(`Base Case: Element [${low}] is single`, `Array slice [${low}..${high}] has only 1 element, so arr[${low}] = ${arr[low]} is trivially sorted.`, {
        codeLine: 2,
        range: [low, high],
      });
      return;
    }

    addStep(`Partitioning Range [${low}..${high}]`, `Focusing on sub-array slice [${low}..${high}]. Selecting pivot element.`, {
      codeLine: 4,
      range: [low, high],
    });

    // Partition using Lomuto scheme with rightmost element as pivot
    const pivotVal = arr[high];
    const pivotIdx = high;

    addStep(`Pivot Selected: ${pivotVal}`, `Chose rightmost element arr[${high}] = ${pivotVal} as partition pivot. Elements smaller will move left, larger to right.`, {
      codeLine: 5,
      pivot: pivotIdx,
      range: [low, high],
    });

    let i = low - 1; // Index of smaller element

    for (let j = low; j < high; j++) {
      comparisons++;
      addStep(`Comparing arr[${j}] with Pivot`, `Comparing arr[${j}] = ${arr[j]} against pivot ${pivotVal}.`, {
        codeLine: 7,
        comparing: [j, pivotIdx],
        pivot: pivotIdx,
        range: [low, high],
        details: `${arr[j]} <= ${pivotVal} is ${arr[j] <= pivotVal ? 'TRUE (will swap)' : 'FALSE (continue)'}`,
      });

      if (arr[j] <= pivotVal) {
        i++;
        if (i !== j) {
          swaps++;
          // Swap arr[i] and arr[j]
          const temp = arr[i];
          arr[i] = arr[j];
          arr[j] = temp;

          addStep(`Swapping arr[${i}] and arr[${j}]`, `Swapped ${arr[i]} and ${arr[j]} so that smaller values accumulate on the left.`, {
            codeLine: 9,
            swapping: [i, j],
            pivot: pivotIdx,
            range: [low, high],
          });
        }
      }
    }

    // Place pivot in correct position
    const targetPivotPos = i + 1;
    if (targetPivotPos !== high) {
      swaps++;
      const temp = arr[targetPivotPos];
      arr[targetPivotPos] = arr[high];
      arr[high] = temp;

      addStep(`Placing Pivot ${pivotVal} at Sorted Index [${targetPivotPos}]`, `Swapped pivot into its correct final sorted position at index ${targetPivotPos}.`, {
        codeLine: 11,
        swapping: [targetPivotPos, high],
        pivot: targetPivotPos,
        range: [low, high],
      });
    }

    sortedSet.add(targetPivotPos);
    addStep(`Pivot ${pivotVal} Locked in Position`, `Pivot element arr[${targetPivotPos}] = ${pivotVal} is now permanently at its sorted position.`, {
      codeLine: 12,
      pivot: targetPivotPos,
      range: [low, high],
    });

    // Recursively sort left and right partitions
    quickSort(low, targetPivotPos - 1);
    quickSort(targetPivotPos + 1, high);
  }

  quickSort(0, arr.length - 1);

  // Mark all as sorted
  for (let k = 0; k < arr.length; k++) {
    sortedSet.add(k);
  }

  addStep('Quick Sort Completed', `Array is fully sorted in ascending order with ${comparisons} comparisons and ${swaps} swaps.`, {
    codeLine: 15,
  });

  return steps;
}
