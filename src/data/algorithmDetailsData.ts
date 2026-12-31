export interface AlgorithmDetailContent {
  id: string;
  name: string;
  overview: string;
  theory: string;
  problemStatement: string;
  approach: string;
  pseudoCode: string;
  dryRunSteps: { step: string; explanation: string }[];
  timeComplexity: {
    best: string;
    average: string;
    worst: string;
    explanation: string;
  };
  spaceComplexity: {
    complexity: string;
    explanation: string;
  };
  applications: string[];
  advantages: string[];
  disadvantages: string[];
  interviewQuestions: { question: string; answer: string; difficulty: 'Easy' | 'Medium' | 'Hard' }[];
  sourceCode: {
    c: string;
    cpp: string;
    java: string;
    python: string;
    javascript: string;
  };
}

export const ALGORITHM_DETAILS: Record<string, AlgorithmDetailContent> = {
  'quick-sort': {
    id: 'quick-sort',
    name: 'Quick Sort',
    overview: 'Quick Sort is a highly efficient, comparison-based, in-place sorting algorithm that uses the divide-and-conquer paradigm. Developed by British computer scientist Tony Hoare in 1959, it remains one of the most widely used general-purpose sorting algorithms in modern standard libraries (e.g., C qsort, C++ std::sort introsort hybrid).',
    theory: 'Quick Sort works by picking an element called a "pivot" from the array and partitioning the remaining elements into two sub-arrays according to whether they are less than or greater than the pivot. The sub-arrays are then recursively sorted in-place. The choice of partition scheme (Lomuto, Hoare, or Median-of-Three) heavily influences practical performance.',
    problemStatement: 'Given an unsorted array of N elements, rearrange the elements in ascending numerical or lexicographical order such that arr[0] <= arr[1] <= ... <= arr[N-1] with optimal O(N log N) expected time.',
    approach: '1. Select Pivot: Pick a pivot element (e.g., last element in Lomuto partition).\n2. Partition: Reorder the array so that all elements with values less than the pivot come before the pivot, while all elements with values greater than the pivot come after it.\n3. Recurse: Recursively apply the above steps to the sub-array of smaller elements and separately to the sub-array of greater elements.\n4. Base Case: When a partition range has 0 or 1 elements, it is already sorted.',
    pseudoCode: `function quickSort(arr, low, high):
    if low < high:
        // pi is partitioning index, arr[pi] is at right place
        pi = partition(arr, low, high)
        
        quickSort(arr, low, pi - 1)  // Before pi
        quickSort(arr, pi + 1, high) // After pi

function partition(arr, low, high):
    pivot = arr[high]  // Lomuto scheme
    i = low - 1
    for j = low to high - 1:
        if arr[j] <= pivot:
            i = i + 1
            swap(arr[i], arr[j])
    swap(arr[i + 1], arr[high])
    return i + 1`,
    dryRunSteps: [
      { step: 'Input: [10, 80, 30, 90, 40, 50, 70]', explanation: 'Initial array with pivot = 70 (high index 6).' },
      { step: 'Scan & Compare', explanation: 'Elements 10, 30, 40, 50 are smaller than 70 and grouped on the left; 80, 90 are larger.' },
      { step: 'Pivot Placement', explanation: 'Pivot 70 is swapped with 80, resulting in [10, 30, 40, 50, 70, 90, 80]. Index 4 is locked.' },
      { step: 'Recursive Left Call', explanation: 'Sub-array [10, 30, 40, 50] is partitioned recursively with pivot 50.' },
      { step: 'Recursive Right Call', explanation: 'Sub-array [90, 80] is partitioned with pivot 80, swapping 90 and 80 to yield [80, 90].' },
      { step: 'Consolidated Result', explanation: 'All partitions resolved: [10, 30, 40, 50, 70, 80, 90].' },
    ],
    timeComplexity: {
      best: 'O(N log N)',
      average: 'O(N log N)',
      worst: 'O(N²)',
      explanation: 'Best and average cases occur when the partition splits the array roughly in half at every level. Worst case O(N²) occurs when the pivot is consistently the smallest or largest element (e.g., already sorted array with naive last-element pivot).',
    },
    spaceComplexity: {
      complexity: 'O(log N)',
      explanation: 'Quick Sort is an in-place sort requiring O(1) auxiliary data memory. Auxiliary space of O(log N) is consumed by the recursion call stack in balanced executions.',
    },
    applications: [
      'Standard library sorting (C++ std::sort introsort, Java Dual-Pivot QuickSort for primitives).',
      'Order statistics and selection algorithms (QuickSelect to find k-th smallest element in O(N)).',
      'Computer graphics ray tracing and bounding volume hierarchy generation.',
      'Numerical analysis and scientific computing matrix pivots.',
    ],
    advantages: [
      'Excellent cache locality and low constant factor overhead in CPU memory hierarchy.',
      'In-place sorting requiring minimal O(log N) auxiliary memory.',
      'Easily parallelizable due to independent recursive sub-partitions.',
    ],
    disadvantages: [
      'Unstable sorting algorithm (relative order of duplicate items may change).',
      'Degrades to O(N²) quadratic time on already sorted inputs if pivot selection is naive.',
      'Recursive depth can trigger stack overflow on massive adversarial datasets without tail-call optimization.',
    ],
    interviewQuestions: [
      {
        question: 'Why is Quick Sort preferred over Merge Sort for sorting arrays in memory?',
        answer: 'Quick Sort operates in-place with O(log N) stack overhead and exhibits superior CPU cache locality because it accesses contiguous array memory. Merge Sort requires O(N) additional auxiliary memory for merging arrays.',
        difficulty: 'Medium',
      },
      {
        question: 'How can we avoid the worst-case O(N²) runtime in Quick Sort?',
        answer: 'By using randomized pivot selection, the Median-of-Three technique (taking median of first, middle, and last elements), or falling back to Heap Sort when recursion depth exceeds 2*log(N) (known as IntroSort).',
        difficulty: 'Medium',
      },
      {
        question: 'Is Quick Sort stable? If not, how could it be made stable?',
        answer: 'Standard Quick Sort is unstable due to long-range element swaps across the pivot. It can be made stable by preserving initial array indices alongside values, though this increases space complexity to O(N).',
        difficulty: 'Hard',
      },
    ],
    sourceCode: {
      c: `#include <stdio.h>

void swap(int* a, int* b) {
    int t = *a;
    *a = *b;
    *b = t;
}

int partition(int arr[], int low, int high) {
    int pivot = arr[high];
    int i = (low - 1);
    for (int j = low; j <= high - 1; j++) {
        if (arr[j] <= pivot) {
            i++;
            swap(&arr[i], &arr[j]);
        }
    }
    swap(&arr[i + 1], &arr[high]);
    return (i + 1);
}

void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}`,
      cpp: `#include <iostream>
#include <vector>

int partition(std::vector<int>& arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; ++j) {
        if (arr[j] <= pivot) {
            ++i;
            std::swap(arr[i], arr[j]);
        }
    }
    std::swap(arr[i + 1], arr[high]);
    return i + 1;
}

void quickSort(std::vector<int>& arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}`,
      java: `public class QuickSort {
    public static void sort(int[] arr, int low, int high) {
        if (low < high) {
            int pi = partition(arr, low, high);
            sort(arr, low, pi - 1);
            sort(arr, pi + 1, high);
        }
    }

    private static int partition(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1;
        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                i++;
                int temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
        int temp = arr[i + 1];
        arr[i + 1] = arr[high];
        arr[high] = temp;
        return i + 1;
    }
}`,
      python: `def quick_sort(arr, low=0, high=None):
    if high is None:
        high = len(arr) - 1
    if low < high:
        pi = partition(arr, low, high)
        quick_sort(arr, low, pi - 1)
        quick_sort(arr, pi + 1, high)
    return arr

def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1
    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1`,
      javascript: `function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
  return arr;
}

function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (arr[j] <= pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}`,
    },
  },

  'merge-sort': {
    id: 'merge-sort',
    name: 'Merge Sort',
    overview: 'Merge Sort is a quintessential divide-and-conquer, comparison-based algorithm designed by John von Neumann in 1945. It divides the input array into two equal halves, recursively sorts them, and efficiently merges the sorted halves into a consolidated sorted sequence with guaranteed O(N log N) worst-case time.',
    theory: 'Merge Sort divides the array into sub-arrays of size 1, which are trivially sorted. In the combine phase, it repeatedly merges adjacent sub-arrays using a two-pointer merge algorithm. Because it always divides the input strictly in halves regardless of data order, its time complexity is deterministic.',
    problemStatement: 'Sort an array of N comparable items such that the output is stably ordered with guaranteed O(N log N) time complexity across all inputs.',
    approach: '1. Divide: Calculate the midpoint mid = (low + high) / 2 and split array into left half [low..mid] and right half [mid+1..high].\n2. Conquer: Recursively invoke mergeSort on the left half and right half until single-element base cases are reached.\n3. Combine: Merge the two sorted halves by comparing head elements with two pointers and populating a sorted auxiliary buffer.\n4. Copy Back: Transfer merged items back into the target original slice.',
    pseudoCode: `function mergeSort(arr, left, right):
    if left < right:
        mid = floor((left + right) / 2)
        mergeSort(arr, left, mid)
        mergeSort(arr, mid + 1, right)
        merge(arr, left, mid, right)

function merge(arr, left, mid, right):
    create leftArray from arr[left..mid]
    create rightArray from arr[mid+1..right]
    
    i = 0, j = 0, k = left
    while i < length(leftArray) and j < length(rightArray):
        if leftArray[i] <= rightArray[j]:
            arr[k] = leftArray[i]
            i = i + 1
        else:
            arr[k] = rightArray[j]
            j = j + 1
        k = k + 1
    copy remaining elements...`,
    dryRunSteps: [
      { step: 'Input: [38, 27, 43, 3, 9, 82, 10]', explanation: 'Initial 7-element unsorted array.' },
      { step: 'Split Halves', explanation: 'Divided into left half [38, 27, 43, 3] and right half [9, 82, 10].' },
      { step: 'Recursively Divide to Atoms', explanation: 'Splits continue until single elements [38], [27], [43], [3] are isolated.' },
      { step: 'Merge [38] & [27]', explanation: '27 < 38 -> Merged to [27, 38].' },
      { step: 'Merge [43] & [3]', explanation: '3 < 43 -> Merged to [3, 43].' },
      { step: 'Merge [27, 38] & [3, 43]', explanation: 'Two-pointer merge produces [3, 27, 38, 43].' },
      { step: 'Merge with Right Half', explanation: 'Right half sorted into [9, 10, 82]. Final merge produces [3, 9, 10, 27, 38, 43, 82].' },
    ],
    timeComplexity: {
      best: 'O(N log N)',
      average: 'O(N log N)',
      worst: 'O(N log N)',
      explanation: 'Because the recursion tree always has log₂(N) levels and each level takes O(N) work to merge, the time complexity is strictly O(N log N) for all inputs (best, average, and worst cases).',
    },
    spaceComplexity: {
      complexity: 'O(N)',
      explanation: 'Requires an auxiliary array of size N to store and merge sub-arrays before copying them back to the original array.',
    },
    applications: [
      'Sorting linked lists with O(1) auxiliary space (due to pointer manipulation).',
      'External sorting for datasets too large to fit in RAM (e.g., tape drives, disk files).',
      'Inversion counting problems (counting how far an array is from being sorted).',
      'E-commerce product ranking and database merge-join algorithms.',
    ],
    advantages: [
      'Guaranteed O(N log N) runtime with zero risk of worst-case quadratic degradation.',
      'Stable sorting algorithm (preserves relative order of equal keys).',
      'Highly suited for external sorting and linked lists.',
    ],
    disadvantages: [
      'Requires O(N) additional memory allocation for arrays.',
      'Slower than Quick Sort in practice for small to medium in-memory arrays due to memory copying overhead.',
      'Not strictly in-place for standard array implementations.',
    ],
    interviewQuestions: [
      {
        question: 'Why is Merge Sort preferred for sorting singly linked lists over Quick Sort?',
        answer: 'In linked lists, nodes can be inserted in O(1) extra space without allocating contiguous arrays. Merge Sort does not require random access, whereas Quick Sort needs O(1) random indexing for efficient partition pointers.',
        difficulty: 'Medium',
      },
      {
        question: 'How is Merge Sort adapted for External Sorting of terabyte-scale datasets?',
        answer: 'Data is broken into memory-sized chunks, sorted using internal sort, written as sorted runs to disk, and then merged using a k-way merge with a min-heap.',
        difficulty: 'Hard',
      },
      {
        question: 'Can Merge Sort be implemented in O(1) auxiliary space for arrays?',
        answer: 'Yes, block merge sort and in-place merge variants exist, but they are significantly more complex and have higher constant time factors.',
        difficulty: 'Hard',
      },
    ],
    sourceCode: {
      c: `#include <stdio.h>
#include <stdlib.h>

void merge(int arr[], int l, int m, int r) {
    int n1 = m - l + 1;
    int n2 = r - m;
    int L[n1], R[n2];

    for (int i = 0; i < n1; i++) L[i] = arr[l + i];
    for (int j = 0; j < n2; j++) R[j] = arr[m + 1 + j];

    int i = 0, j = 0, k = l;
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) {
            arr[k++] = L[i++];
        } else {
            arr[k++] = R[j++];
        }
    }
    while (i < n1) arr[k++] = L[i++];
    while (j < n2) arr[k++] = R[j++];
}

void mergeSort(int arr[], int l, int r) {
    if (l < r) {
        int m = l + (r - l) / 2;
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}`,
      cpp: `#include <iostream>
#include <vector>

void merge(std::vector<int>& arr, int l, int m, int r) {
    std::vector<int> left(arr.begin() + l, arr.begin() + m + 1);
    std::vector<int> right(arr.begin() + m + 1, arr.begin() + r + 1);

    size_t i = 0, j = 0, k = l;
    while (i < left.size() && j < right.size()) {
        if (left[i] <= right[j]) arr[k++] = left[i++];
        else arr[k++] = right[j++];
    }
    while (i < left.size()) arr[k++] = left[i++];
    while (j < right.size()) arr[k++] = right[j++];
}

void mergeSort(std::vector<int>& arr, int l, int r) {
    if (l < r) {
        int m = l + (r - l) / 2;
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}`,
      java: `public class MergeSort {
    public static void sort(int[] arr, int l, int r) {
        if (l < r) {
            int m = l + (r - l) / 2;
            sort(arr, l, m);
            sort(arr, m + 1, r);
            merge(arr, l, m, r);
        }
    }

    private static void merge(int[] arr, int l, int m, int r) {
        int n1 = m - l + 1;
        int n2 = r - m;
        int[] L = new int[n1];
        int[] R = new int[n2];

        System.arraycopy(arr, l, L, 0, n1);
        System.arraycopy(arr, m + 1, R, 0, n2);

        int i = 0, j = 0, k = l;
        while (i < n1 && j < n2) {
            if (L[i] <= R[j]) arr[k++] = L[i++];
            else arr[k++] = R[j++];
        }
        while (i < n1) arr[k++] = L[i++];
        while (j < n2) arr[k++] = R[j++];
    }
}`,
      python: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr

    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])

    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    result.extend(left[i:])
    result.extend(right[j:])
    return result`,
      javascript: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }
  return result.concat(left.slice(i)).concat(right.slice(j));
}`,
    },
  },

  'dijkstra': {
    id: 'dijkstra',
    name: "Dijkstra's Shortest Path",
    overview: "Dijkstra's Algorithm is a greedy single-source shortest path algorithm designed by Dutch computer scientist Edsger W. Dijkstra in 1956. It computes the shortest paths from a source vertex to all other vertices in a weighted graph with non-negative edge weights.",
    theory: "Dijkstra maintains a set of visited vertices whose shortest distance from the source is known and an unvisited set. At each step, it extracts the unvisited vertex with the minimum tentative distance using a min-priority queue (min-heap) and relaxes all its outgoing edges.",
    problemStatement: "Given a weighted directed or undirected graph G = (V, E) with non-negative edge weights and a source vertex S, find the length of the shortest path from S to every vertex in V.",
    approach: "1. Initialization: Set dist[source] = 0 and dist[v] = ∞ for all other vertices. Insert all vertices into a min-priority queue.\n2. Extract Min: Pop the vertex u with the smallest dist[u].\n3. Edge Relaxation: For each neighbor v of u with edge weight w, if dist[u] + w < dist[v], update dist[v] = dist[u] + w and set parent[v] = u.\n4. Repeat until priority queue is empty.",
    pseudoCode: `function dijkstra(graph, source):
    dist = map with default Infinity
    dist[source] = 0
    pq = MinPriorityQueue()
    pq.insert(source, 0)
    
    while not pq.isEmpty():
        u = pq.extractMin()
        for each (v, weight) in neighbors(u):
            if dist[u] + weight < dist[v]:
                dist[v] = dist[u] + weight
                parent[v] = u
                pq.insertOrDecreaseKey(v, dist[v])
    return dist, parent`,
    dryRunSteps: [
      { step: 'Init dist[A] = 0, others = ∞', explanation: 'Start at root A with distance 0; Priority Queue has [A: 0].' },
      { step: 'Extract A, relax neighbors B and C', explanation: 'A->B (w=4) gives dist[B] = 4; A->C (w=2) gives dist[C] = 2. C is now closest.' },
      { step: 'Extract C (dist=2), relax B, D, E', explanation: 'C->B (w=1) gives dist[B] = min(4, 2+1) = 3 (relaxed!). C->D gives 10, C->E gives 12.' },
      { step: 'Extract B (dist=3), relax D', explanation: 'B->D (w=5) gives dist[D] = min(10, 3+5) = 8 (relaxed!).' },
      { step: 'Extract D & E, reach destination F', explanation: 'D->F (w=6) gives 14, E->F (w=3) gives 11. Shortest path to F is 11.' },
    ],
    timeComplexity: {
      best: 'O((V + E) log V)',
      average: 'O((V + E) log V)',
      worst: 'O((V + E) log V)',
      explanation: 'Using a binary min-heap, extracting min takes O(log V) for V vertices and edge relaxation takes O(log V) for E edges.',
    },
    spaceComplexity: {
      complexity: 'O(V)',
      explanation: 'Space required for the distance map, previous-node pointers, and priority queue.',
    },
    applications: [
      'GPS navigation systems and Google Maps driving route optimization.',
      'Network routing protocols (OSPF - Open Shortest Path First, IS-IS).',
      'Telecommunications bandwidth and latency minimization.',
    ],
    advantages: [
      'Guaranteed to find optimal shortest path on graphs with non-negative edge weights.',
      'Highly efficient with min-heap / priority queue implementation.',
    ],
    disadvantages: [
      'Cannot handle negative edge weights (can enter infinite loop or produce incorrect distances; Bellman-Ford required).',
      'Explores in all directions rather than directed toward goal (A* search is faster when heuristic exists).',
    ],
    interviewQuestions: [
      {
        question: "Why does Dijkstra's algorithm fail with negative edge weights?",
        answer: 'Dijkstra greedily marks a vertex as finalized/settled once extracted from the priority queue, assuming no future edge can decrease its distance. Negative weights invalidate this assumption.',
        difficulty: 'Medium',
      },
      {
        question: "How does A* algorithm improve upon Dijkstra's algorithm?",
        answer: 'A* uses a heuristic function h(v) to estimate distance to the goal, prioritizing exploration toward the destination rather than expanding uniformly in all directions.',
        difficulty: 'Medium',
      },
    ],
    sourceCode: {
      c: `// Dijkstra in C
#include <stdio.h>
#define INF 99999
#define V 6

int minDistance(int dist[], int visited[]) {
    int min = INF, min_index = -1;
    for (int v = 0; v < V; v++)
        if (!visited[v] && dist[v] <= min) {
            min = dist[v];
            min_index = v;
        }
    return min_index;
}

void dijkstra(int graph[V][V], int src) {
    int dist[V], visited[V] = {0};
    for (int i = 0; i < V; i++) dist[i] = INF;
    dist[src] = 0;

    for (int count = 0; count < V - 1; count++) {
        int u = minDistance(dist, visited);
        if (u == -1) break;
        visited[u] = 1;
        for (int v = 0; v < V; v++)
            if (!visited[v] && graph[u][v] && dist[u] != INF && dist[u] + graph[u][v] < dist[v])
                dist[v] = dist[u] + graph[u][v];
    }
}`,
      cpp: `#include <iostream>
#include <vector>
#include <queue>

using namespace std;

typedef pair<int, int> pii; // {dist, node}

vector<int> dijkstra(int V, vector<vector<pii>>& adj, int src) {
    priority_queue<pii, vector<pii>, greater<pii>> pq;
    vector<int> dist(V, 1e9);

    dist[src] = 0;
    pq.push({0, src});

    while (!pq.empty()) {
        int d = pq.top().first;
        int u = pq.top().second;
        pq.pop();

        if (d > dist[u]) continue;

        for (auto& edge : adj[u]) {
            int v = edge.first;
            int weight = edge.second;
            if (dist[u] + weight < dist[v]) {
                dist[v] = dist[u] + weight;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}`,
      java: `import java.util.*;

public class Dijkstra {
    static class Edge { int to, weight; Edge(int t, int w) { to = t; weight = w; } }
    
    public static int[] dijkstra(int V, List<List<Edge>> adj, int src) {
        int[] dist = new int[V];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[src] = 0;
        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[1]));
        pq.offer(new int[]{src, 0});

        while (!pq.isEmpty()) {
            int[] curr = pq.poll();
            int u = curr[0], d = curr[1];
            if (d > dist[u]) continue;

            for (Edge e : adj.get(u)) {
                if (dist[u] + e.weight < dist[e.to]) {
                    dist[e.to] = dist[u] + e.weight;
                    pq.offer(new int[]{e.to, dist[e.to]});
                }
            }
        }
        return dist;
    }
}`,
      python: `import heapq

def dijkstra(graph, start):
    distances = {node: float('inf') for node in graph}
    distances[start] = 0
    pq = [(0, start)]

    while pq:
        current_dist, u = heapq.heappop(pq)
        if current_dist > distances[u]:
            continue

        for neighbor, weight in graph[u].items():
            dist = current_dist + weight
            if dist < distances[neighbor]:
                distances[neighbor] = dist
                heapq.heappush(pq, (dist, neighbor))

    return distances`,
      javascript: `function dijkstra(graph, start) {
  const distances = {};
  const visited = new Set();
  for (const node of Object.keys(graph)) distances[node] = Infinity;
  distances[start] = 0;

  while (true) {
    let closestNode = null;
    let shortestDist = Infinity;
    for (const [node, dist] of Object.entries(distances)) {
      if (!visited.has(node) && dist < shortestDist) {
        shortestDist = dist;
        closestNode = node;
      }
    }
    if (!closestNode || shortestDist === Infinity) break;
    visited.add(closestNode);

    for (const [neighbor, weight] of Object.entries(graph[closestNode])) {
      const dist = distances[closestNode] + weight;
      if (dist < distances[neighbor]) {
        distances[neighbor] = dist;
      }
    }
  }
  return distances;
}`,
    },
  },

  'bfs': {
    id: 'bfs',
    name: 'Breadth First Search (BFS)',
    overview: 'Breadth First Search is a fundamental graph traversal algorithm that explores all vertices at the current depth before moving on to vertices at the next depth level using a First-In-First-Out (FIFO) queue.',
    theory: 'BFS systematically visits vertices in layers radiating outwards from a chosen root vertex. On unweighted graphs, BFS guarantees finding the shortest path between the start node and any reachable vertex.',
    problemStatement: 'Traverse all reachable vertices of a graph layer by layer, starting from a given source node.',
    approach: '1. Mark start vertex as visited and enqueue it into a FIFO queue.\n2. While queue is not empty, dequeue vertex u.\n3. For every unvisited neighbor v of u, mark v as visited and enqueue it.\n4. Repeat until all connected vertices have been processed.',
    pseudoCode: `function BFS(graph, start):
    visited = set()
    queue = FIFOQueue()
    
    visited.add(start)
    queue.enqueue(start)
    
    while not queue.isEmpty():
        u = queue.dequeue()
        process(u)
        for each v in neighbors(u):
            if v not in visited:
                visited.add(v)
                queue.enqueue(v)`,
    dryRunSteps: [
      { step: 'Init with root 0', explanation: 'Visited: {0}, Queue: [0].' },
      { step: 'Dequeue 0, discover 1 and 2', explanation: 'Neighbors 1 and 2 added to queue: [1, 2].' },
      { step: 'Dequeue 1, discover 3 and 4', explanation: 'Neighbors 3 and 4 added to queue: [2, 3, 4].' },
      { step: 'Dequeue 2, discover 4 already visited', explanation: 'Queue remains [3, 4].' },
      { step: 'Dequeue 3 & 4, discover destination 5', explanation: 'Level-order traversal complete: 0 -> 1 -> 2 -> 3 -> 4 -> 5.' },
    ],
    timeComplexity: {
      best: 'O(V + E)',
      average: 'O(V + E)',
      worst: 'O(V + E)',
      explanation: 'Every vertex is enqueued and dequeued at most once O(V), and every edge is examined at most twice in undirected graphs O(E).',
    },
    spaceComplexity: {
      complexity: 'O(V)',
      explanation: 'Memory needed for the visited hash set and the FIFO queue holding frontier vertices.',
    },
    applications: [
      'Shortest path in unweighted graphs (e.g. minimum degree of separation in social networks).',
      'Web crawlers indexing pages level by level.',
      'Broadcasting protocols in computer networking.',
    ],
    advantages: ['Guaranteed to find the shortest path on unweighted graphs.', 'Never gets trapped in infinite depth branches.'],
    disadvantages: ['Consumes more memory than DFS when the branching factor is large.'],
    interviewQuestions: [
      {
        question: 'How does BFS find the shortest path in an unweighted graph?',
        answer: 'Since BFS explores layer-by-layer, the first time a target vertex is reached, the path taken must have the minimum number of edges from the source.',
        difficulty: 'Easy',
      },
    ],
    sourceCode: {
      c: `void bfs(int adj[V][V], int start) {
    int visited[V] = {0}, queue[V], front = 0, rear = 0;
    visited[start] = 1;
    queue[rear++] = start;
    while (front < rear) {
        int u = queue[front++];
        printf("%d ", u);
        for (int v = 0; v < V; v++)
            if (adj[u][v] && !visited[v]) {
                visited[v] = 1;
                queue[rear++] = v;
            }
    }
}`,
      cpp: `void bfs(int start, const vector<vector<int>>& adj) {
    vector<bool> visited(adj.size(), false);
    queue<int> q;
    visited[start] = true;
    q.push(start);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : adj[u])
            if (!visited[v]) {
                visited[v] = true;
                q.push(v);
            }
    }
}`,
      java: `public void bfs(int start, List<List<Integer>> adj) {
    boolean[] visited = new boolean[adj.size()];
    Queue<Integer> q = new LinkedList<>();
    visited[start] = true;
    q.offer(start);
    while (!q.isEmpty()) {
        int u = q.poll();
        for (int v : adj.get(u))
            if (!visited[v]) {
                visited[v] = true;
                q.offer(v);
            }
    }
}`,
      python: `from collections import deque

def bfs(graph, start):
    visited = {start}
    queue = deque([start])
    order = []
    while queue:
        u = queue.popleft()
        order.append(u)
        for v in graph[u]:
            if v not in visited:
                visited.add(v)
                queue.append(v)
    return order`,
      javascript: `function bfs(graph, start) {
  const visited = new Set([start]);
  const queue = [start];
  const order = [];
  while (queue.length > 0) {
    const u = queue.shift();
    order.push(u);
    for (const v of graph[u] || []) {
      if (!visited.has(v)) {
        visited.add(v);
        queue.push(v);
      }
    }
  }
  return order;
}`,
    },
  },

  'dfs': {
    id: 'dfs',
    name: 'Depth First Search (DFS)',
    overview: 'Depth First Search is an exhaustive graph traversal algorithm that plunges as deep as possible along each branch before backtracking via recursion or a LIFO stack.',
    theory: 'DFS explores along paths until dead-ends are reached, making it the foundational engine for cycle detection, topological sorting, connected components, and pathfinding in mazes.',
    problemStatement: 'Traverse all nodes in a graph by going deep along each branch before backtracking.',
    approach: '1. Mark the current node as visited.\n2. Recur on all adjacent unvisited neighbors.\n3. Backtrack when no unvisited neighbors remain.',
    pseudoCode: `function DFS(graph, u, visited):
    visited.add(u)
    process(u)
    for each v in neighbors(u):
        if v not in visited:
            DFS(graph, v, visited)`,
    dryRunSteps: [
      { step: 'Start at root 0', explanation: 'Mark 0 as visited. Call stack: [0].' },
      { step: 'Diving into child 1', explanation: 'Call stack: [0, 1].' },
      { step: 'Diving into grandchild 3', explanation: 'Call stack: [0, 1, 3].' },
      { step: 'Diving into leaf 5', explanation: 'Call stack: [0, 1, 3, 5]. Dead end!' },
      { step: 'Backtrack and explore remaining branches', explanation: 'Pops back up to explore node 4 and 2.' },
    ],
    timeComplexity: {
      best: 'O(V + E)',
      average: 'O(V + E)',
      worst: 'O(V + E)',
      explanation: 'Every vertex is visited once and each edge is examined once/twice.',
    },
    spaceComplexity: {
      complexity: 'O(V)',
      explanation: 'Stack space proportional to maximum recursion depth.',
    },
    applications: ['Cycle detection in graphs.', 'Topological sorting.', 'Solving mazes and sudoku puzzle state spaces.'],
    advantages: ['Low memory consumption along narrow paths.', 'Ideal for detecting connectivity and cycles.'],
    disadvantages: ['Can get stuck in deep or infinite branches in infinite graphs.'],
    interviewQuestions: [
      {
        question: 'How do you detect a cycle in a directed graph using DFS?',
        answer: 'Use 3-color coloring (White=Unvisited, Gray=Currently on recursion stack, Black=Finished). Encountering a Gray node indicates a back-edge and hence a cycle.',
        difficulty: 'Medium',
      },
    ],
    sourceCode: {
      c: `void dfs(int u, int adj[V][V], int visited[V]) {
    visited[u] = 1;
    printf("%d ", u);
    for (int v = 0; v < V; v++)
        if (adj[u][v] && !visited[v])
            dfs(v, adj, visited);
}`,
      cpp: `void dfs(int u, const vector<vector<int>>& adj, vector<bool>& visited) {
    visited[u] = true;
    for (int v : adj[u])
        if (!visited[v]) dfs(v, adj, visited);
}`,
      java: `public void dfs(int u, List<List<Integer>> adj, boolean[] visited) {
    visited[u] = true;
    for (int v : adj.get(u))
        if (!visited[v]) dfs(v, adj, visited);
}`,
      python: `def dfs(graph, u, visited=None):
    if visited is None: visited = set()
    visited.add(u)
    for v in graph[u]:
        if v not in visited:
            dfs(graph, v, visited)
    return visited`,
      javascript: `function dfs(graph, u, visited = new Set()) {
  visited.add(u);
  for (const v of graph[u] || []) {
    if (!visited.has(v)) dfs(graph, v, visited);
  }
  return visited;
}`,
    },
  },

  'kruskal': {
    id: 'kruskal',
    name: "Kruskal's Algorithm",
    overview: "Kruskal's Algorithm is a greedy Minimum Spanning Tree algorithm that sorts all edges by weight and progressively adds the cheapest edge that does not form a cycle, verified via a Disjoint Set (Union-Find) data structure.",
    theory: "By using the cut property of minimum spanning trees, Kruskal's guarantees finding an optimal MST with minimum total edge weight connecting all vertices.",
    problemStatement: "Find a subset of edges that connects all vertices in a connected, edge-weighted graph with minimum possible total weight and no cycles.",
    approach: "1. Sort all edges in non-decreasing order of weight.\n2. Initialize a Disjoint Set for all vertices.\n3. For each edge (u, v): if find(u) != find(v), add edge to MST and union(u, v).\n4. Terminate when MST contains V - 1 edges.",
    pseudoCode: `function kruskal(graph):
    A = empty set
    sort edges by weight ascending
    makeSet for each vertex v
    
    for each edge (u, v) in sorted edges:
        if find(u) != find(v):
            A.add((u, v))
            union(u, v)
    return A`,
    dryRunSteps: [
      { step: 'Sort edges', explanation: 'Sorted by weight: (B-C: 1), (A-C: 2), (D-E: 2), (E-F: 3), (A-B: 4), ...' },
      { step: 'Add B-C (w=1)', explanation: 'Find(B) != Find(C) -> Add to MST. Cost = 1.' },
      { step: 'Add A-C (w=2)', explanation: 'Find(A) != Find(C) -> Add to MST. Cost = 3.' },
      { step: 'Add D-E (w=2)', explanation: 'Separate component connected. Cost = 5.' },
      { step: 'Add E-F (w=3)', explanation: 'Connects F. Cost = 8.' },
      { step: 'Cycle check A-B (w=4)', explanation: 'Find(A) == Find(B) (both connected through C) -> Rejected cycle!' },
    ],
    timeComplexity: {
      best: 'O(E log E)',
      average: 'O(E log E)',
      worst: 'O(E log E)',
      explanation: 'Sorting edges takes O(E log E). Disjoint set operations with path compression take nearly O(1) amortized.',
    },
    spaceComplexity: {
      complexity: 'O(V)',
      explanation: 'Storage for the disjoint set parent and rank arrays.',
    },
    applications: ['Designing telecommunication, electrical grid, and water pipeline networks with minimal cable/piping costs.'],
    advantages: ['Particularly efficient for sparse graphs (where E << V²).'],
    disadvantages: ['Requires sorting all edges upfront, which can be slower than Prim for dense graphs.'],
    interviewQuestions: [
      {
        question: 'Why is Union-Find essential in Kruskal’s algorithm?',
        answer: 'Union-Find provides near-constant O(α(V)) time to check whether adding an edge creates a cycle (find operation) and to merge components (union operation).',
        difficulty: 'Medium',
      },
    ],
    sourceCode: {
      c: `// Kruskal in C with Union-Find
#include <stdio.h>
#include <stdlib.h>

struct Edge { int src, dest, weight; };
int find(int parent[], int i) {
    if (parent[i] == i) return i;
    return parent[i] = find(parent, parent[i]);
}
void unionSet(int parent[], int x, int y) {
    int xroot = find(parent, x);
    int yroot = find(parent, y);
    parent[xroot] = yroot;
}`,
      cpp: `// Kruskal in C++
#include <vector>
#include <algorithm>

struct Edge { int u, v, w; };

int findRoot(int i, std::vector<int>& parent) {
    if (parent[i] == i) return i;
    return parent[i] = findRoot(parent[i], parent);
}

int kruskal(int n, std::vector<Edge>& edges) {
    std::sort(edges.begin(), edges.end(), [](const Edge& a, const Edge& b){ return a.w < b.w; });
    std::vector<int> parent(n);
    for (int i = 0; i < n; ++i) parent[i] = i;

    int totalWeight = 0;
    for (const auto& e : edges) {
        int rU = findRoot(e.u, parent);
        int rV = findRoot(e.v, parent);
        if (rU != rV) {
            parent[rU] = rV;
            totalWeight += e.w;
        }
    }
    return totalWeight;
}`,
      java: `import java.util.*;

public class Kruskal {
    static class Edge implements Comparable<Edge> {
        int u, v, weight;
        public int compareTo(Edge o) { return Integer.compare(this.weight, o.weight); }
    }
}`,
      python: `def kruskal(n, edges):
    edges.sort(key=lambda x: x[2])
    parent = list(range(n))

    def find(i):
        if parent[i] == i: return i
        parent[i] = find(parent[i])
        return parent[i]

    mst = []
    for u, v, w in edges:
        root_u, root_v = find(u), find(v)
        if root_u != root_v:
            parent[root_u] = root_v
            mst.append((u, v, w))
    return mst`,
      javascript: `function kruskal(n, edges) {
  edges.sort((a, b) => a.w - b.w);
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));

  const mst = [];
  for (const edge of edges) {
    const rootU = find(edge.u);
    const rootV = find(edge.v);
    if (rootU !== rootV) {
      parent[rootU] = rootV;
      mst.push(edge);
    }
  }
  return mst;
}`,
    },
  },

  'prim': {
    id: 'prim',
    name: "Prim's Algorithm",
    overview: "Prim's Algorithm is a greedy Minimum Spanning Tree algorithm that starts with an arbitrary root vertex and grows the tree one vertex at a time by always selecting the cheapest edge crossing the cut boundary.",
    theory: "At each step, Prim's selects a minimum weight edge connecting a vertex in the growing tree to a vertex outside the tree, maintaining connectivity throughout execution.",
    problemStatement: "Construct a Minimum Spanning Tree for a connected, weighted, undirected graph starting from an initial vertex.",
    approach: "1. Maintain a set of vertices already in the MST.\n2. In each iteration, pick the minimum-weight edge (u, v) such that u is in the MST and v is not.\n3. Add v to the MST and repeat until all vertices are included.",
    pseudoCode: `function prim(graph, start):
    mst = []
    visited = {start}
    pq = MinPriorityQueue(edges incident to start)
    
    while visited.size < V:
        (u, v, weight) = pq.extractMin()
        if v not in visited:
            visited.add(v)
            mst.add((u, v, weight))
            for each neighbor w of v:
                if w not in visited:
                    pq.insert((v, w, weight))
    return mst`,
    dryRunSteps: [
      { step: 'Start at node A', explanation: 'MST contains {A}. Incident edges: (A-C: 2), (A-B: 4).' },
      { step: 'Pick A-C (w=2)', explanation: 'Minimum cut edge. MST now contains {A, C}. Total weight = 2.' },
      { step: 'Pick C-B (w=1)', explanation: 'C-B is now minimum cut edge. B added to MST. Total weight = 3.' },
      { step: 'Pick B-D or D-E', explanation: 'MST continues growing until all vertices are connected.' },
    ],
    timeComplexity: {
      best: 'O((V + E) log V)',
      average: 'O((V + E) log V)',
      worst: 'O((V + E) log V)',
      explanation: 'With a binary heap priority queue, extraction takes O(log V) and key updates take O(log V).',
    },
    spaceComplexity: {
      complexity: 'O(V)',
      explanation: 'Key array and priority queue holding vertices.',
    },
    applications: ['Laying fiber optic cable infrastructure, power grid distribution, game map road network generation.'],
    advantages: ['Faster than Kruskal for dense graphs (where E ~ V²).', 'Spanning tree remains connected at every intermediate step.'],
    disadvantages: ['Requires priority queue structure with decrease-key capability for maximum efficiency.'],
    interviewQuestions: [
      {
        question: "When is Prim's algorithm preferred over Kruskal's algorithm?",
        answer: "Prim's algorithm with an adjacency matrix or Fibonacci heap runs in O(V²), making it superior for dense graphs where E is close to V². Kruskal's is better suited for sparse graphs.",
        difficulty: 'Medium',
      },
    ],
    sourceCode: {
      c: `void primMST(int graph[V][V]) {
    int parent[V], key[V], mstSet[V] = {0};
    for (int i = 0; i < V; i++) key[i] = INF;
    key[0] = 0; parent[0] = -1;
    for (int count = 0; count < V - 1; count++) {
        int u = minKey(key, mstSet);
        mstSet[u] = 1;
        for (int v = 0; v < V; v++)
            if (graph[u][v] && !mstSet[v] && graph[u][v] < key[v]) {
                parent[v] = u;
                key[v] = graph[u][v];
            }
    }
}`,
      cpp: `int primMST(int V, const vector<vector<pair<int,int>>>& adj) {
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<pair<int,int>>> pq;
    vector<bool> inMST(V, false);
    pq.push({0, 0});
    int total = 0;
    while (!pq.empty()) {
        auto [w, u] = pq.top(); pq.pop();
        if (inMST[u]) continue;
        inMST[u] = true;
        total += w;
        for (auto [v, weight] : adj[u])
            if (!inMST[v]) pq.push({weight, v});
    }
    return total;
}`,
      java: `public int prim(int V, List<List<int[]>> adj) {
    boolean[] visited = new boolean[V];
    PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
    pq.offer(new int[]{0, 0});
    int sum = 0;
    while (!pq.isEmpty()) {
        int[] curr = pq.poll();
        int w = curr[0], u = curr[1];
        if (visited[u]) continue;
        visited[u] = true;
        sum += w;
        for (int[] edge : adj.get(u))
            if (!visited[edge[0]]) pq.offer(new int[]{edge[1], edge[0]});
    }
    return sum;
}`,
      python: `import heapq

def prim(graph, start):
    mst = []
    visited = {start}
    edges = [(weight, start, to) for to, weight in graph[start].items()]
    heapq.heapify(edges)

    while edges:
        weight, frm, to = heapq.heappop(edges)
        if to not in visited:
            visited.add(to)
            mst.append((frm, to, weight))
            for next_to, next_w in graph[to].items():
                if next_to not in visited:
                    heapq.heappush(edges, (next_w, to, next_to))
    return mst`,
      javascript: `function prim(graph, start) {
  const visited = new Set([start]);
  const mst = [];
  while (visited.size < Object.keys(graph).length) {
    let minEdge = null;
    let minW = Infinity;
    for (const u of visited) {
      for (const [v, w] of Object.entries(graph[u])) {
        if (!visited.has(v) && w < minW) {
          minW = w;
          minEdge = { from: u, to: v, weight: w };
        }
      }
    }
    if (!minEdge) break;
    visited.add(minEdge.to);
    mst.push(minEdge);
  }
  return mst;
}`,
    },
  },

  'topological-sort': {
    id: 'topological-sort',
    name: 'Topological Sorting',
    overview: 'Topological Sorting of a Directed Acyclic Graph (DAG) is a linear ordering of its vertices such that for every directed edge (u -> v), vertex u comes before vertex v in the ordering.',
    theory: "Implemented via Kahn's algorithm (BFS with in-degree tracking) or reverse post-order DFS. If the graph contains a directed cycle, no topological ordering exists.",
    problemStatement: 'Given a DAG, find a valid sequential order of tasks satisfying all prerequisite constraints.',
    approach: "1. Calculate in-degree for all vertices.\n2. Enqueue all vertices with in-degree = 0.\n3. While queue is not empty: dequeue u, add to result, decrement in-degree of all neighbors v. If in-degree of v becomes 0, enqueue v.\n4. If result length < V, graph has a cycle.",
    pseudoCode: `function topologicalSort(graph):
    inDegree = computeInDegrees(graph)
    queue = FIFOQueue()
    for v in vertices:
        if inDegree[v] == 0: queue.enqueue(v)
        
    order = []
    while not queue.isEmpty():
        u = queue.dequeue()
        order.append(u)
        for neighbor v of u:
            inDegree[v] -= 1
            if inDegree[v] == 0: queue.enqueue(v)
            
    if length(order) != V: return "Cycle Detected!"
    return order`,
    dryRunSteps: [
      { step: 'Compute In-Degrees', explanation: 'Node 5: 0, Node 4: 0, Node 2: 1, Node 0: 2, Node 3: 1, Node 1: 2.' },
      { step: 'Enqueue In-degree 0: [5, 4]', explanation: 'Nodes 5 and 4 have no incoming dependencies.' },
      { step: 'Process 5', explanation: 'Removes edges 5->2, 5->0. In-degree of 2 becomes 0 -> Enqueue 2.' },
      { step: 'Process 4', explanation: 'Removes edges 4->0, 4->1. In-degree of 0 becomes 0 -> Enqueue 0.' },
      { step: 'Process remaining vertices', explanation: 'Valid linear sequence generated: [5, 4, 2, 0, 3, 1].' },
    ],
    timeComplexity: {
      best: 'O(V + E)',
      average: 'O(V + E)',
      worst: 'O(V + E)',
      explanation: "Kahn's algorithm visits every vertex once and decrements in-degree along each directed edge once.",
    },
    spaceComplexity: {
      complexity: 'O(V)',
      explanation: 'In-degree dictionary and zero-in-degree queue.',
    },
    applications: ['Build systems dependency resolution (e.g., Webpack, Bazel, Make).', 'Course prerequisite scheduling in universities.'],
    advantages: ['Detects directed cycles automatically.', 'Linear time complexity O(V + E).'],
    disadvantages: ['Only works on Directed Acyclic Graphs (DAGs).'],
    interviewQuestions: [
      {
        question: 'Can an undirected graph have a topological sort?',
        answer: 'No, an undirected edge between u and v implies both (u -> v) and (v -> u), which creates an immediate cycle of length 2.',
        difficulty: 'Easy',
      },
    ],
    sourceCode: {
      c: `void topoSort(int adj[V][V]) {
    int inDegree[V] = {0}, queue[V], front = 0, rear = 0;
    for (int i = 0; i < V; i++)
        for (int j = 0; j < V; j++)
            if (adj[i][j]) inDegree[j]++;
    for (int i = 0; i < V; i++)
        if (inDegree[i] == 0) queue[rear++] = i;
    while (front < rear) {
        int u = queue[front++];
        printf("%d ", u);
        for (int v = 0; v < V; v++)
            if (adj[u][v] && --inDegree[v] == 0) queue[rear++] = v;
    }
}`,
      cpp: `vector<int> topoSort(int V, const vector<vector<int>>& adj) {
    vector<int> inDegree(V, 0);
    for (int u = 0; u < V; ++u)
        for (int v : adj[u]) inDegree[v]++;
    queue<int> q;
    for (int i = 0; i < V; ++i)
        if (inDegree[i] == 0) q.push(i);
    vector<int> order;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        order.push_back(u);
        for (int v : adj[u])
            if (--inDegree[v] == 0) q.push(v);
    }
    return order;
}`,
      java: `public List<Integer> topoSort(int V, List<List<Integer>> adj) {
    int[] inDegree = new int[V];
    for (int u = 0; u < V; u++)
        for (int v : adj.get(u)) inDegree[v]++;
    Queue<Integer> q = new LinkedList<>();
    for (int i = 0; i < V; i++)
        if (inDegree[i] == 0) q.offer(i);
    List<Integer> order = new ArrayList<>();
    while (!q.isEmpty()) {
        int u = q.poll();
        order.add(u);
        for (int v : adj.get(u))
            if (--inDegree[v] == 0) q.offer(v);
    }
    return order;
}`,
      python: `from collections import deque

def topological_sort(graph):
    in_degree = {u: 0 for u in graph}
    for u in graph:
        for v in graph[u]:
            in_degree[v] = in_degree.get(v, 0) + 1

    queue = deque([u for u, deg in in_degree.items() if deg == 0])
    order = []
    while queue:
        u = queue.popleft()
        order.append(u)
        for v in graph.get(u, []):
            in_degree[v] -= 1
            if in_degree[v] == 0:
                queue.append(v)
    return order`,
      javascript: `function topologicalSort(graph) {
  const inDegree = {};
  for (const node of Object.keys(graph)) inDegree[node] = 0;
  for (const u of Object.keys(graph)) {
    for (const v of graph[u]) inDegree[v] = (inDegree[v] || 0) + 1;
  }
  const queue = Object.keys(inDegree).filter((n) => inDegree[n] === 0);
  const order = [];
  while (queue.length > 0) {
    const u = queue.shift();
    order.push(u);
    for (const v of graph[u] || []) {
      inDegree[v]--;
      if (inDegree[v] === 0) queue.push(v);
    }
  }
  return order;
}`,
    },
  },

  'knapsack-01': {
    id: 'knapsack-01',
    name: '0/1 Knapsack Problem',
    overview: 'The 0/1 Knapsack Problem is an archetypal combinatorial optimization problem solved using 2D dynamic programming. Given items with specific weights and values, the goal is to determine the optimal subset of items to pack into a knapsack of capacity W such that the total value is maximized and capacity is not exceeded.',
    theory: 'The problem exhibits optimal substructure and overlapping subproblems. Each item can either be included (1) or excluded (0). The recurrence relation is: dp[i][w] = dp[i-1][w] if wt[i] > w, else max(dp[i-1][w], val[i] + dp[i-1][w - wt[i]]).',
    problemStatement: 'Given N items where each item i has weight wt[i] and profit val[i], and a knapsack of maximum weight capacity W, maximize total value without exceeding W.',
    approach: '1. Create a 2D table dp[N+1][W+1] initialized to 0.\n2. Iterate through each item i from 1 to N and each capacity w from 1 to W.\n3. If item weight exceeds current capacity w, inherit value from above: dp[i][w] = dp[i-1][w].\n4. Otherwise, pick the maximum of excluding the item or including it plus the value of remaining capacity: max(dp[i-1][w], val[i] + dp[i-1][w - wt[i]]).\n5. Backtrack from dp[N][W] to extract chosen items.',
    pseudoCode: `function knapsack01(weights, values, W, n):
    dp = array[n + 1][W + 1] initialized to 0
    
    for i = 1 to n:
        for w = 1 to W:
            if weights[i - 1] <= w:
                dp[i][w] = max(dp[i - 1][w], values[i - 1] + dp[i - 1][w - weights[i - 1]])
            else:
                dp[i][w] = dp[i - 1][w]
                
    return dp[n][W]`,
    dryRunSteps: [
      { step: 'Setup Table', explanation: 'Table initialized with 0 for base capacity 0 and item count 0.' },
      { step: 'Item 1 (wt: 1kg, val: $10)', explanation: 'For all capacities w >= 1, dp[1][w] = 10.' },
      { step: 'Item 2 (wt: 2kg, val: $15)', explanation: 'At w = 3, includes Item 1 + Item 2 to achieve $25.' },
      { step: 'Item 3 (wt: 3kg, val: $40)', explanation: 'At w = 3, max(25, 40) = $40. Item 3 preferred.' },
      { step: 'Final Cell dp[N][W]', explanation: 'Maximum value extracted at bottom-right corner.' },
    ],
    timeComplexity: {
      best: 'O(N × W)',
      average: 'O(N × W)',
      worst: 'O(N × W)',
      explanation: 'Pseudo-polynomial time complexity filling an N x W table where each cell calculation takes O(1) time.',
    },
    spaceComplexity: {
      complexity: 'O(N × W) or O(W)',
      explanation: 'O(N x W) for full 2D reconstruction table, reducible to O(W) with 1D rolling array optimization.',
    },
    applications: ['Resource allocation in cloud computing and budgeting.', 'Cargo loading and packing optimization.', 'Investment portfolio asset selection.'],
    advantages: ['Guarantees globally optimal solution compared to greedy heuristics.'],
    disadvantages: ['Pseudo-polynomial time complexity (exponential in number of bits of W).'],
    interviewQuestions: [
      {
        question: 'Why does the greedy strategy fail for the 0/1 Knapsack problem?',
        answer: 'Greedy choice by highest value-to-weight ratio can leave empty knapsack space that could have been filled by combinations of items yielding a higher overall total value.',
        difficulty: 'Medium',
      },
    ],
    sourceCode: {
      c: `int knapSack(int W, int wt[], int val[], int n) {
    int dp[n + 1][W + 1];
    for (int i = 0; i <= n; i++) {
        for (int w = 0; w <= W; w++) {
            if (i == 0 || w == 0) dp[i][w] = 0;
            else if (wt[i - 1] <= w)
                dp[i][w] = (val[i - 1] + dp[i - 1][w - wt[i - 1]] > dp[i - 1][w]) ?
                            val[i - 1] + dp[i - 1][w - wt[i - 1]] : dp[i - 1][w];
            else dp[i][w] = dp[i - 1][w];
        }
    }
    return dp[n][W];
}`,
      cpp: `int knapSack(int W, const vector<int>& wt, const vector<int>& val, int n) {
    vector<vector<int>> dp(n + 1, vector<int>(W + 1, 0));
    for (int i = 1; i <= n; ++i) {
        for (int w = 1; w <= W; ++w) {
            if (wt[i - 1] <= w)
                dp[i][w] = max(dp[i - 1][w], val[i - 1] + dp[i - 1][w - wt[i - 1]]);
            else dp[i][w] = dp[i - 1][w];
        }
    }
    return dp[n][W];
}`,
      java: `public int knapSack(int W, int[] wt, int[] val, int n) {
    int[][] dp = new int[n + 1][W + 1];
    for (int i = 1; i <= n; i++) {
        for (int w = 1; w <= W; w++) {
            if (wt[i - 1] <= w)
                dp[i][w] = Math.max(dp[i - 1][w], val[i - 1] + dp[i - 1][w - wt[i - 1]]);
            else dp[i][w] = dp[i - 1][w];
        }
    }
    return dp[n][W];
}`,
      python: `def knapsack_01(weights, values, W):
    n = len(weights)
    dp = [[0] * (W + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for w in range(1, W + 1):
            if weights[i - 1] <= w:
                dp[i][w] = max(dp[i - 1][w], values[i - 1] + dp[i - 1][w - weights[i - 1]])
            else:
                dp[i][w] = dp[i - 1][w]
    return dp[n][W]`,
      javascript: `function knapsack01(weights, values, W) {
  const n = weights.length;
  const dp = Array.from({ length: n + 1 }, () => Array(W + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    for (let w = 1; w <= W; w++) {
      if (weights[i - 1] <= w) {
        dp[i][w] = Math.max(dp[i - 1][w], values[i - 1] + dp[i - 1][w - weights[i - 1]]);
      } else {
        dp[i][w] = dp[i - 1][w];
      }
    }
  }
  return dp[n][W];
}`,
    },
  },

  'warshall': {
    id: 'warshall',
    name: "Warshall's Algorithm",
    overview: "Warshall's Algorithm is a dynamic programming algorithm that computes the transitive closure (reachability matrix) of a directed graph. Published by Stephen Warshall in 1962, it determines if a path exists between every pair of vertices.",
    theory: "Warshall constructs a sequence of boolean matrices R(0), R(1), ..., R(n). R(k)[i][j] is 1 if there is a directed path from vertex i to vertex j with intermediate vertices restricted to {1, 2, ..., k}. Recurrence: R(k)[i][j] = R(k-1)[i][j] OR (R(k-1)[i][k] AND R(k-1)[k][j]).",
    problemStatement: "Given a directed graph of V vertices represented by an adjacency matrix, compute the boolean reachability matrix where cell (i, j) = 1 iff there is a path from i to j.",
    approach: "1. Initialize reachability matrix R = adjacency matrix.\n2. For each intermediate vertex k from 0 to V-1:\n3. For each source vertex i from 0 to V-1:\n4. For each destination vertex j from 0 to V-1:\n5. R[i][j] = R[i][j] || (R[i][k] && R[k][j]).\n6. Return final reachability matrix.",
    pseudoCode: `function warshall(adjMatrix, V):
    R = copy(adjMatrix)
    for k = 0 to V - 1:
        for i = 0 to V - 1:
            for j = 0 to V - 1:
                R[i][j] = R[i][j] || (R[i][k] && R[k][j])
    return R`,
    dryRunSteps: [
      { step: 'Load Adjacency Matrix R(0)', explanation: 'Direct edges represented by 1s.' },
      { step: 'k = 0 (Vertex A)', explanation: 'If A connects to C and B connects to A, set R[B][C] = 1.' },
      { step: 'k = 1 (Vertex B)', explanation: 'Paths routed through vertex B unlocked.' },
      { step: 'Final Matrix R(V)', explanation: 'Transitive closure matrix completely populated.' },
    ],
    timeComplexity: {
      best: 'O(V³)',
      average: 'O(V³)',
      worst: 'O(V³)',
      explanation: 'Triply nested loops each executing V times.',
    },
    spaceComplexity: {
      complexity: 'O(V²)',
      explanation: 'V x V boolean matrix storing transitive reachability.',
    },
    applications: ['Detecting reachability in social networks and distributed networks.', 'Compilers dead code analysis and variable reference propagation.'],
    advantages: ['Extremely simple triply-nested loop structure, easily optimized via bitsets.'],
    disadvantages: ['O(V³) cubic time complexity becomes slow on large graphs with thousands of nodes.'],
    interviewQuestions: [
      {
        question: "How can Warshall's algorithm be optimized using bitwise operations?",
        answer: 'By representing each row of the reachability matrix as a bitset, the innermost loop can be replaced with a single bitwise OR operation: row[i] |= row[k] if bit k in row[i] is set, achieving a 64x speedup on 64-bit architectures.',
        difficulty: 'Medium',
      },
    ],
    sourceCode: {
      c: `void warshall(int graph[V][V]) {
    int R[V][V];
    for (int i = 0; i < V; i++)
        for (int j = 0; j < V; j++)
            R[i][j] = graph[i][j];

    for (int k = 0; k < V; k++)
        for (int i = 0; i < V; i++)
            for (int j = 0; j < V; j++)
                R[i][j] = R[i][j] || (R[i][k] && R[k][j]);
}`,
      cpp: `void warshall(vector<vector<int>>& R) {
    int V = R.size();
    for (int k = 0; k < V; ++k)
        for (int i = 0; i < V; ++i)
            for (int j = 0; j < V; ++j)
                R[i][j] = R[i][j] || (R[i][k] && R[k][j]);
}`,
      java: `public void warshall(int[][] R) {
    int V = R.length;
    for (int k = 0; k < V; k++)
        for (int i = 0; i < V; i++)
            for (int j = 0; j < V; j++)
                R[i][j] = (R[i][j] == 1 || (R[i][k] == 1 && R[k][j] == 1)) ? 1 : 0;
}`,
      python: `def warshall(graph):
    V = len(graph)
    R = [row[:] for row in graph]
    for k in range(V):
        for i in range(V):
            for j in range(V):
                R[i][j] = R[i][j] or (R[i][k] and R[k][j])
    return R`,
      javascript: `function warshall(graph) {
  const V = graph.length;
  const R = graph.map((row) => [...row]);
  for (let k = 0; k < V; k++) {
    for (let i = 0; i < V; i++) {
      for (let j = 0; j < V; j++) {
        R[i][j] = R[i][j] || (R[i][k] && R[k][j]) ? 1 : 0;
      }
    }
  }
  return R;
}`,
    },
  },

  'floyd-warshall': {
    id: 'floyd-warshall',
    name: 'Floyd-Warshall Algorithm',
    overview: 'The Floyd-Warshall Algorithm is an all-pairs shortest path dynamic programming algorithm published by Robert Floyd in 1962. It computes shortest distances between all pairs of vertices in an edge-weighted directed graph.',
    theory: 'Floyd-Warshall tests whether routing through intermediate vertex k provides a shorter path between vertex i and vertex j. Recurrence: D(k)[i][j] = min(D(k-1)[i][j], D(k-1)[i][k] + D(k-1)[k][j]). Can also detect negative cycles if any diagonal entry D[i][i] becomes negative.',
    problemStatement: 'Find shortest paths between every pair of vertices in a directed, edge-weighted graph that contains no negative-weight cycles.',
    approach: '1. Initialize distance matrix D with direct edge weights, 0 on diagonals, and ∞ elsewhere.\n2. Iterate through each vertex k as an intermediate node from 0 to V-1.\n3. For each pair (i, j): D[i][j] = min(D[i][j], D[i][k] + D[k][j]).\n4. Check if any diagonal D[i][i] < 0 (indicates negative weight cycle).',
    pseudoCode: `function floydWarshall(matrix, V):
    dist = copy(matrix)
    for k = 0 to V - 1:
        for i = 0 to V - 1:
            for j = 0 to V - 1:
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j] = dist[i][k] + dist[k][j]
    return dist`,
    dryRunSteps: [
      { step: 'Init D(0)', explanation: 'Direct edge distances loaded; unreachable edges marked ∞.' },
      { step: 'k = 0', explanation: 'Intermediate paths via vertex 0 evaluated.' },
      { step: 'k = 1', explanation: 'Intermediate paths via vertex 1 evaluated.' },
      { step: 'All-Pairs Complete', explanation: 'Shortest distances between all vertex pairs determined.' },
    ],
    timeComplexity: {
      best: 'O(V³)',
      average: 'O(V³)',
      worst: 'O(V³)',
      explanation: 'Three nested loops over V vertices.',
    },
    spaceComplexity: {
      complexity: 'O(V²)',
      explanation: 'V x V distance matrix.',
    },
    applications: ['All-pairs routing tables in telecommunications networks.', 'Finding graph diameter, center, and radius.'],
    advantages: ['Simple to implement.', 'Handles negative edge weights (provided no negative cycle exists).'],
    disadvantages: ['O(V³) runtime is slower than Johnson’s algorithm O(V² log V + VE) on sparse graphs.'],
    interviewQuestions: [
      {
        question: 'How does Floyd-Warshall detect negative weight cycles?',
        answer: 'If any diagonal element D[i][i] becomes less than 0 after algorithm completion, a negative cycle containing vertex i exists.',
        difficulty: 'Medium',
      },
    ],
    sourceCode: {
      c: `void floydWarshall(int dist[V][V]) {
    for (int k = 0; k < V; k++)
        for (int i = 0; i < V; i++)
            for (int j = 0; j < V; j++)
                if (dist[i][k] != INF && dist[k][j] != INF && dist[i][k] + dist[k][j] < dist[i][j])
                    dist[i][j] = dist[i][k] + dist[k][j];
}`,
      cpp: `void floydWarshall(vector<vector<int>>& dist) {
    int V = dist.size();
    for (int k = 0; k < V; ++k)
        for (int i = 0; i < V; ++i)
            for (int j = 0; j < V; ++j)
                if (dist[i][k] != 1e9 && dist[k][j] != 1e9)
                    dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);
}`,
      java: `public void floydWarshall(int[][] dist) {
    int V = dist.length;
    for (int k = 0; k < V; k++)
        for (int i = 0; i < V; i++)
            for (int j = 0; j < V; j++)
                if (dist[i][k] != 99999 && dist[k][j] != 99999)
                    dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j]);
}`,
      python: `def floyd_warshall(graph):
    V = len(graph)
    dist = [row[:] for row in graph]
    for k in range(V):
        for i in range(V):
            for j in range(V):
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j] = dist[i][k] + dist[k][j]
    return dist`,
      javascript: `function floydWarshall(matrix) {
  const V = matrix.length;
  const dist = matrix.map((row) => [...row]);
  for (let k = 0; k < V; k++) {
    for (let i = 0; i < V; i++) {
      for (let j = 0; j < V; j++) {
        if (dist[i][k] + dist[k][j] < dist[i][j]) {
          dist[i][j] = dist[i][k] + dist[k][j];
        }
      }
    }
  }
  return dist;
}`,
    },
  },
};
