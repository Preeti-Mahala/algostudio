import { VisualizerMetrics } from '@/types/visualizer';
import { SortingVisualizerStep } from './quickSort';

export function generateMergeSortSteps(initialArray: number[]): SortingVisualizerStep[] {
  const steps: SortingVisualizerStep[] = [];
  const arr = [...initialArray];
  const sortedSet = new Set<number>();

  let comparisons = 0;
  let swaps = 0; // In merge sort, represents writes to array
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
    const memoryKb = +(0.25 * arr.length + 0.1 * (options.range ? 2 : 1)).toFixed(2);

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

  addStep('Initial Array State', 'Loaded initial unsorted array. Preparing to divide into recursive sub-problems.', {
    codeLine: 1,
  });

  function mergeSort(left: number, right: number) {
    if (left >= right) {
      if (left === right) sortedSet.add(left);
      return;
    }

    const mid = Math.floor((left + right) / 2);

    addStep(`Dividing Range [${left}..${right}]`, `Split array at mid index ${mid} into left sub-array [${left}..${mid}] and right sub-array [${mid + 1}..${right}].`, {
      codeLine: 3,
      range: [left, right],
      pivot: mid,
      details: `Left half: [${arr.slice(left, mid + 1).join(', ')}] | Right half: [${arr.slice(mid + 1, right + 1).join(', ')}]`,
    });

    mergeSort(left, mid);
    mergeSort(mid + 1, right);

    merge(left, mid, right);
  }

  function merge(left: number, mid: number, right: number) {
    addStep(`Merging Sub-Arrays [${left}..${mid}] and [${mid + 1}..${right}]`, `Beginning two-way merge on sorted halves into a consolidated sorted sequence.`, {
      codeLine: 7,
      range: [left, right],
    });

    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);

    let i = 0;
    let j = 0;
    let k = left;

    while (i < leftArr.length && j < rightArr.length) {
      comparisons++;
      const leftActualIdx = left + i;
      const rightActualIdx = mid + 1 + j;

      addStep(`Comparing ${leftArr[i]} and ${rightArr[j]}`, `Evaluating left candidate arr[${leftActualIdx}] = ${leftArr[i]} vs right candidate arr[${rightActualIdx}] = ${rightArr[j]}.`, {
        codeLine: 9,
        comparing: [leftActualIdx, rightActualIdx],
        range: [left, right],
        details: `${leftArr[i]} <= ${rightArr[j]} ? Pick ${leftArr[i] <= rightArr[j] ? leftArr[i] : rightArr[j]}`,
      });

      if (leftArr[i] <= rightArr[j]) {
        arr[k] = leftArr[i];
        swaps++;
        addStep(`Writing ${leftArr[i]} to Position [${k}]`, `Placed smaller element ${leftArr[i]} into merged array at index ${k}.`, {
          codeLine: 10,
          swapping: [k],
          range: [left, right],
        });
        i++;
      } else {
        arr[k] = rightArr[j];
        swaps++;
        addStep(`Writing ${rightArr[j]} to Position [${k}]`, `Placed smaller element ${rightArr[j]} into merged array at index ${k}.`, {
          codeLine: 12,
          swapping: [k],
          range: [left, right],
        });
        j++;
      }
      k++;
    }

    // Copy remaining elements of leftArr
    while (i < leftArr.length) {
      arr[k] = leftArr[i];
      swaps++;
      addStep(`Flushing Remaining Left Element ${leftArr[i]}`, `Copied leftover element ${leftArr[i]} into index ${k}.`, {
        codeLine: 14,
        swapping: [k],
        range: [left, right],
      });
      i++;
      k++;
    }

    // Copy remaining elements of rightArr
    while (j < rightArr.length) {
      arr[k] = rightArr[j];
      swaps++;
      addStep(`Flushing Remaining Right Element ${rightArr[j]}`, `Copied leftover element ${rightArr[j]} into index ${k}.`, {
        codeLine: 16,
        swapping: [k],
        range: [left, right],
      });
      j++;
      k++;
    }

    // Mark current merged section
    for (let idx = left; idx <= right; idx++) {
      sortedSet.add(idx);
    }

    addStep(`Merged Range [${left}..${right}] Complete`, `Sub-array slice [${left}..${right}] is now fully merged and sorted.`, {
      codeLine: 18,
      range: [left, right],
    });
  }

  mergeSort(0, arr.length - 1);

  // Mark all elements sorted
  for (let idx = 0; idx < arr.length; idx++) {
    sortedSet.add(idx);
  }

  addStep('Merge Sort Completed', `Array is fully sorted with ${comparisons} comparisons and ${swaps} write operations.`, {
    codeLine: 20,
  });

  return steps;
}
