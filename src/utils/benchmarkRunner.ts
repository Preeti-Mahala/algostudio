export interface BenchmarkResult {
  algorithmId: string;
  name: string;
  inputSize: number;
  distribution: string;
  timeMs: number;
  comparisons: number;
  swapsOrUpdates: number;
  memoryKb: number;
  timeComplexity: string;
  spaceComplexity: string;
}

export type DistributionType = 'random' | 'sorted' | 'reversed' | 'nearlySorted';

export interface ComparisonAlgorithmOption {
  id: string;
  name: string;
  category: string;
  timeComplexity: string;
  spaceComplexity: string;
}

export const COMPARISON_ALGORITHMS: ComparisonAlgorithmOption[] = [
  {
    id: 'quick-sort',
    name: 'Quick Sort',
    category: 'Divide & Conquer',
    timeComplexity: 'O(N log N)',
    spaceComplexity: 'O(log N)',
  },
  {
    id: 'merge-sort',
    name: 'Merge Sort',
    category: 'Divide & Conquer',
    timeComplexity: 'O(N log N)',
    spaceComplexity: 'O(N)',
  },
  {
    id: 'heap-sort',
    name: 'Heap Sort',
    category: 'Tree / Selection',
    timeComplexity: 'O(N log N)',
    spaceComplexity: 'O(1)',
  },
  {
    id: 'insertion-sort',
    name: 'Insertion Sort',
    category: 'Incremental',
    timeComplexity: 'O(N²)',
    spaceComplexity: 'O(1)',
  },
  {
    id: 'bubble-sort',
    name: 'Bubble Sort',
    category: 'Exchange',
    timeComplexity: 'O(N²)',
    spaceComplexity: 'O(1)',
  },
  {
    id: 'selection-sort',
    name: 'Selection Sort',
    category: 'Selection',
    timeComplexity: 'O(N²)',
    spaceComplexity: 'O(1)',
  },
];

export function generateBenchmarkArray(size: number, distribution: DistributionType): number[] {
  const arr: number[] = [];
  for (let i = 0; i < size; i++) {
    arr.push(Math.floor(Math.random() * 1000) + 1);
  }

  if (distribution === 'sorted') {
    return arr.sort((a, b) => a - b);
  }
  if (distribution === 'reversed') {
    return arr.sort((a, b) => b - a);
  }
  if (distribution === 'nearlySorted') {
    arr.sort((a, b) => a - b);
    // Swap ~5% of elements
    const swaps = Math.max(1, Math.floor(size * 0.05));
    for (let k = 0; k < swaps; k++) {
      const i1 = Math.floor(Math.random() * size);
      const i2 = Math.floor(Math.random() * size);
      const temp = arr[i1];
      arr[i1] = arr[i2];
      arr[i2] = temp;
    }
    return arr;
  }

  return arr;
}

export function runSortingBenchmark(
  algorithmId: string,
  inputArray: number[],
  distribution: DistributionType
): BenchmarkResult {
  const arr = [...inputArray];
  let comparisons = 0;
  let swaps = 0;
  const start = performance.now();

  // 1. Quick Sort
  if (algorithmId === 'quick-sort') {
    function quickSort(low: number, high: number) {
      if (low < high) {
        const pivot = arr[high];
        let i = low - 1;
        for (let j = low; j < high; j++) {
          comparisons++;
          if (arr[j] <= pivot) {
            i++;
            swaps++;
            const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
          }
        }
        swaps++;
        const t = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = t;
        const pi = i + 1;

        quickSort(low, pi - 1);
        quickSort(pi + 1, high);
      }
    }
    quickSort(0, arr.length - 1);

    const timeMs = +(performance.now() - start).toFixed(3);
    const memoryKb = +(arr.length * 0.008 + 0.5).toFixed(2);

    return {
      algorithmId: 'quick-sort',
      name: 'Quick Sort',
      inputSize: arr.length,
      distribution,
      timeMs: Math.max(0.01, timeMs),
      comparisons,
      swapsOrUpdates: swaps,
      memoryKb,
      timeComplexity: distribution === 'sorted' || distribution === 'reversed' ? 'O(N²)' : 'O(N log N)',
      spaceComplexity: 'O(log N)',
    };
  }

  // 2. Heap Sort
  if (algorithmId === 'heap-sort') {
    function heapify(n: number, i: number) {
      let largest = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;

      if (left < n) {
        comparisons++;
        if (arr[left] > arr[largest]) {
          largest = left;
        }
      }

      if (right < n) {
        comparisons++;
        if (arr[right] > arr[largest]) {
          largest = right;
        }
      }

      if (largest !== i) {
        swaps++;
        const temp = arr[i]; arr[i] = arr[largest]; arr[largest] = temp;
        heapify(n, largest);
      }
    }

    // Build max heap
    for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) {
      heapify(arr.length, i);
    }

    // Extract elements
    for (let i = arr.length - 1; i > 0; i--) {
      swaps++;
      const temp = arr[0]; arr[0] = arr[i]; arr[i] = temp;
      heapify(i, 0);
    }

    const timeMs = +(performance.now() - start).toFixed(3);
    const memoryKb = +(arr.length * 0.004 + 0.3).toFixed(2);

    return {
      algorithmId: 'heap-sort',
      name: 'Heap Sort',
      inputSize: arr.length,
      distribution,
      timeMs: Math.max(0.01, timeMs),
      comparisons,
      swapsOrUpdates: swaps,
      memoryKb,
      timeComplexity: 'O(N log N)',
      spaceComplexity: 'O(1)',
    };
  }

  // 3. Insertion Sort
  if (algorithmId === 'insertion-sort') {
    for (let i = 1; i < arr.length; i++) {
      const key = arr[i];
      let j = i - 1;
      while (j >= 0) {
        comparisons++;
        if (arr[j] > key) {
          arr[j + 1] = arr[j];
          swaps++;
          j--;
        } else {
          break;
        }
      }
      arr[j + 1] = key;
      swaps++;
    }

    const timeMs = +(performance.now() - start).toFixed(3);
    const memoryKb = +(arr.length * 0.002 + 0.2).toFixed(2);

    return {
      algorithmId: 'insertion-sort',
      name: 'Insertion Sort',
      inputSize: arr.length,
      distribution,
      timeMs: Math.max(0.01, timeMs),
      comparisons,
      swapsOrUpdates: swaps,
      memoryKb,
      timeComplexity: distribution === 'sorted' || distribution === 'nearlySorted' ? 'O(N)' : 'O(N²)',
      spaceComplexity: 'O(1)',
    };
  }

  // 4. Bubble Sort
  if (algorithmId === 'bubble-sort') {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
      let swapped = false;
      for (let j = 0; j < n - i - 1; j++) {
        comparisons++;
        if (arr[j] > arr[j + 1]) {
          swaps++;
          const temp = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = temp;
          swapped = true;
        }
      }
      if (!swapped) break;
    }

    const timeMs = +(performance.now() - start).toFixed(3);
    const memoryKb = +(arr.length * 0.002 + 0.2).toFixed(2);

    return {
      algorithmId: 'bubble-sort',
      name: 'Bubble Sort',
      inputSize: arr.length,
      distribution,
      timeMs: Math.max(0.01, timeMs),
      comparisons,
      swapsOrUpdates: swaps,
      memoryKb,
      timeComplexity: distribution === 'sorted' ? 'O(N)' : 'O(N²)',
      spaceComplexity: 'O(1)',
    };
  }

  // 5. Selection Sort
  if (algorithmId === 'selection-sort') {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < n; j++) {
        comparisons++;
        if (arr[j] < arr[minIdx]) {
          minIdx = j;
        }
      }
      if (minIdx !== i) {
        swaps++;
        const temp = arr[i]; arr[i] = arr[minIdx]; arr[minIdx] = temp;
      }
    }

    const timeMs = +(performance.now() - start).toFixed(3);
    const memoryKb = +(arr.length * 0.002 + 0.2).toFixed(2);

    return {
      algorithmId: 'selection-sort',
      name: 'Selection Sort',
      inputSize: arr.length,
      distribution,
      timeMs: Math.max(0.01, timeMs),
      comparisons,
      swapsOrUpdates: swaps,
      memoryKb,
      timeComplexity: 'O(N²)',
      spaceComplexity: 'O(1)',
    };
  }

  // 6. Merge Sort (default fallback)
  function mergeSort(l: number, r: number) {
    if (l < r) {
      const m = Math.floor((l + r) / 2);
      mergeSort(l, m);
      mergeSort(m + 1, r);
      merge(l, m, r);
    }
  }

  function merge(l: number, m: number, r: number) {
    const left = arr.slice(l, m + 1);
    const right = arr.slice(m + 1, r + 1);
    let i = 0, j = 0, k = l;
    while (i < left.length && j < right.length) {
      comparisons++;
      if (left[i] <= right[j]) {
        arr[k++] = left[i++];
      } else {
        arr[k++] = right[j++];
      }
      swaps++;
    }
    while (i < left.length) {
      arr[k++] = left[i++];
      swaps++;
    }
    while (j < right.length) {
      arr[k++] = right[j++];
      swaps++;
    }
  }

  mergeSort(0, arr.length - 1);
  const timeMs = +(performance.now() - start).toFixed(3);
  const memoryKb = +(arr.length * 0.016 + 1.2).toFixed(2);

  return {
    algorithmId: 'merge-sort',
    name: 'Merge Sort',
    inputSize: arr.length,
    distribution,
    timeMs: Math.max(0.01, timeMs),
    comparisons,
    swapsOrUpdates: swaps,
    memoryKb,
    timeComplexity: 'O(N log N)',
    spaceComplexity: 'O(N)',
  };
}

// Generate theoretical growth curves
export function generateComplexityCurves(maxN: number = 100) {
  const points = [];
  const step = Math.max(5, Math.floor(maxN / 12));

  for (let n = 5; n <= maxN; n += step) {
    points.push({
      n,
      'O(N)': n,
      'O(N log N)': Math.round(n * Math.log2(n)),
      'O(N²)': Math.round(n * n / 10), // scaled for visualization
    });
  }
  return points;
}
