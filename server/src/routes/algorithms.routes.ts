import { Router, Request, Response } from 'express';

export const algorithmsRouter = Router();

const ALGORITHMS_LIST = [
  { id: 'quick-sort', name: 'Quick Sort', category: 'Sorting', difficulty: 'Medium', timeComplexity: 'O(N log N)', spaceComplexity: 'O(log N)' },
  { id: 'merge-sort', name: 'Merge Sort', category: 'Sorting', difficulty: 'Medium', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
  { id: 'dijkstra', name: "Dijkstra's Algorithm", category: 'Graph', difficulty: 'Medium', timeComplexity: 'O((V + E) log V)', spaceComplexity: 'O(V)' },
  { id: 'bfs', name: 'Breadth First Search (BFS)', category: 'Graph', difficulty: 'Easy', timeComplexity: 'O(V + E)', spaceComplexity: 'O(V)' },
  { id: 'dfs', name: 'Depth First Search (DFS)', category: 'Graph', difficulty: 'Easy', timeComplexity: 'O(V + E)', spaceComplexity: 'O(V)' },
  { id: 'topological-sort', name: 'Topological Sorting', category: 'Graph', difficulty: 'Medium', timeComplexity: 'O(V + E)', spaceComplexity: 'O(V)' },
  { id: 'kruskal', name: "Kruskal's Algorithm", category: 'Graph', difficulty: 'Medium', timeComplexity: 'O(E log E)', spaceComplexity: 'O(V)' },
  { id: 'prim', name: "Prim's Algorithm", category: 'Graph', difficulty: 'Medium', timeComplexity: 'O((V + E) log V)', spaceComplexity: 'O(V)' },
  { id: 'knapsack-01', name: '0/1 Knapsack Problem', category: 'Dynamic Programming', difficulty: 'Medium', timeComplexity: 'O(N × W)', spaceComplexity: 'O(N × W)' },
  { id: 'warshall', name: "Warshall's Algorithm", category: 'Dynamic Programming', difficulty: 'Medium', timeComplexity: 'O(V³)', spaceComplexity: 'O(V²)' },
  { id: 'floyd-warshall', name: 'Floyd-Warshall Algorithm', category: 'Dynamic Programming', difficulty: 'Hard', timeComplexity: 'O(V³)', spaceComplexity: 'O(V²)' },
];

algorithmsRouter.get('/', (_req: Request, res: Response) => {
  res.status(200).json(ALGORITHMS_LIST);
});

algorithmsRouter.get('/:id', (req: Request, res: Response) => {
  const algo = ALGORITHMS_LIST.find((a) => a.id === req.params.id);
  if (!algo) {
    res.status(404).json({ error: 'Algorithm not found' });
    return;
  }
  res.status(200).json(algo);
});
