import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { ALGORITHMS_DATA } from '@/data/algorithmsData';
import { ALGORITHM_DETAILS } from '@/data/algorithmDetailsData';

// Sorting generators & types
import { generateQuickSortSteps, SortingStepState } from '@/algorithms/sorting/quickSort';
import { generateMergeSortSteps } from '@/algorithms/sorting/mergeSort';

// Graph generators & presets & types
import { GraphData, GraphStepState } from '@/types/graph';
import { STANDARD_WEIGHTED_GRAPH, DAG_TOPO_GRAPH } from '@/algorithms/graph/graphPresets';
import { generateBFSSteps } from '@/algorithms/graph/bfs';
import { generateDFSSteps } from '@/algorithms/graph/dfs';
import { generateDijkstraSteps } from '@/algorithms/graph/dijkstra';
import { generateKruskalSteps } from '@/algorithms/graph/kruskal';
import { generatePrimSteps } from '@/algorithms/graph/prim';
import { generateTopologicalSortSteps } from '@/algorithms/graph/topologicalSort';

// DP & Matrix generators & types
import { KnapsackItem, KnapsackStepState, MatrixStepState } from '@/types/dp';
import { generateKnapsackSteps } from '@/algorithms/dp/knapsack';
import { generateWarshallSteps } from '@/algorithms/dp/warshall';
import { generateFloydWarshallSteps, INF } from '@/algorithms/dp/floydWarshall';

// UI & Framework components
import { useVisualizerPlayback } from '@/hooks/useVisualizerPlayback';
import { VisualizerContainer } from '@/components/visualizer/VisualizerContainer';
import { ArrayVisualizerCanvas } from '@/components/visualizer/ArrayVisualizerCanvas';
import { GraphCanvas } from '@/components/graph/GraphCanvas';
import { DPTableCanvas } from '@/components/dp/DPTableCanvas';
import { PlaybackController } from '@/components/visualizer/PlaybackController';
import { MetricsOutputPanel } from '@/components/visualizer/MetricsOutputPanel';
import { InputPanel } from '@/components/visualizer/InputPanel';
import { GraphInputPanel } from '@/components/graph/GraphInputPanel';
import { DPInputPanel } from '@/components/dp/DPInputPanel';
import { StepTraceView } from '@/components/visualizer/StepTraceView';
import { AlgorithmTheorySection } from '@/components/algorithm/AlgorithmTheorySection';
import { SourceCodeViewer } from '@/components/algorithm/SourceCodeViewer';
import { Button } from '@/components/ui/Button';

export const AlgorithmDetail: React.FC = () => {
  const { algoId } = useParams<{ algoId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  // Active view tab: 'visualizer' | 'theory' | 'code' | 'trace'
  const modeParam = searchParams.get('mode');
  const [activeTab, setActiveTab] = useState<'visualizer' | 'theory' | 'code' | 'trace'>(
    modeParam === 'theory' ? 'theory' : 'visualizer'
  );

  useEffect(() => {
    if (modeParam === 'theory') setActiveTab('theory');
    else if (modeParam === 'visualizer') setActiveTab('visualizer');
  }, [modeParam]);

  const handleTabChange = (tab: 'visualizer' | 'theory' | 'code' | 'trace') => {
    setActiveTab(tab);
    searchParams.set('mode', tab);
    setSearchParams(searchParams);
  };

  const algorithm = ALGORITHMS_DATA.find((a) => a.id === algoId);
  const details = algoId ? ALGORITHM_DETAILS[algoId] : null;

  const isGraphAlgo = algorithm?.category === 'Graph';
  const isDPAlgo = algorithm?.category === 'Dynamic Programming';

  // 1. Array State for Sorting
  const defaultArray = useMemo(() => [48, 15, 82, 34, 91, 27, 65, 19, 73, 42], []);
  const [currentArray, setCurrentArray] = useState<number[]>(defaultArray);

  // 2. Graph State for Graph Algorithms
  const initialGraphData = useMemo(() => {
    if (algoId === 'topological-sort') return DAG_TOPO_GRAPH;
    return STANDARD_WEIGHTED_GRAPH;
  }, [algoId]);
  const [currentGraph, setCurrentGraph] = useState<GraphData>(initialGraphData);

  // 3. DP Knapsack State
  const defaultKnapsackItems: KnapsackItem[] = useMemo(() => [
    { id: 1, name: 'Item 1', weight: 1, value: 15 },
    { id: 2, name: 'Item 2', weight: 3, value: 20 },
    { id: 3, name: 'Item 3', weight: 4, value: 30 },
    { id: 4, name: 'Item 4', weight: 5, value: 45 },
  ], []);
  const [knapsackCapacity, setKnapsackCapacity] = useState<number>(7);
  const [knapsackItems, setKnapsackItems] = useState<KnapsackItem[]>(defaultKnapsackItems);

  // 4. Matrix State for Warshall & Floyd-Warshall
  const defaultVertices = useMemo(() => ['A', 'B', 'C', 'D'], []);
  const defaultWarshallMatrix = useMemo(() => [
    [0, 1, 0, 0],
    [0, 0, 0, 1],
    [0, 0, 0, 0],
    [1, 0, 1, 0],
  ], []);
  const defaultFloydMatrix = useMemo(() => [
    [0, 3, INF, 7],
    [8, 0, 2, INF],
    [5, INF, 0, 1],
    [2, INF, INF, 0],
  ], []);

  const [matrixPreset, setMatrixPreset] = useState<'preset1' | 'preset2'>('preset1');

  // Generate steps based on algorithm ID
  const steps = useMemo(() => {
    if (!algoId) return [];

    // Sorting algorithms
    if (algoId === 'quick-sort') {
      return generateQuickSortSteps(currentArray);
    }
    if (algoId === 'merge-sort') {
      return generateMergeSortSteps(currentArray);
    }

    // Graph algorithms
    if (algoId === 'bfs') {
      return generateBFSSteps(currentGraph);
    }
    if (algoId === 'dfs') {
      return generateDFSSteps(currentGraph);
    }
    if (algoId === 'dijkstra') {
      return generateDijkstraSteps(currentGraph);
    }
    if (algoId === 'kruskal') {
      return generateKruskalSteps(currentGraph);
    }
    if (algoId === 'prim') {
      return generatePrimSteps(currentGraph);
    }
    if (algoId === 'topological-sort') {
      return generateTopologicalSortSteps(currentGraph);
    }

    // DP & Matrix algorithms
    if (algoId === 'knapsack-01') {
      return generateKnapsackSteps(knapsackItems, knapsackCapacity);
    }
    if (algoId === 'warshall') {
      return generateWarshallSteps(defaultVertices, defaultWarshallMatrix);
    }
    if (algoId === 'floyd-warshall') {
      return generateFloydWarshallSteps(defaultVertices, defaultFloydMatrix);
    }

    return [];
  }, [
    algoId,
    currentArray,
    currentGraph,
    knapsackItems,
    knapsackCapacity,
    defaultVertices,
    defaultWarshallMatrix,
    defaultFloydMatrix,
    matrixPreset,
  ]);

  // Reactive playback controller
  const playback = useVisualizerPlayback<any>({
    steps,
    initialSpeed: 1,
  });

  if (!algorithm) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-7 h-7" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Algorithm Not Found</h2>
        <p className="text-sm text-slate-500 mb-6">The requested algorithm does not exist in our virtual lab catalog.</p>
        <Link to="/dashboard">
          <Button variant="primary">Return to Catalog</Button>
        </Link>
      </div>
    );
  }

  // Final result computation
  let finalResultValue: string | null = null;
  let finalResultTitle = 'Execution Result';

  if (playback.status === 'COMPLETED' && playback.currentStep) {
    if (isGraphAlgo) {
      const graphState = playback.currentStep.state as GraphStepState;
      if (graphState.finalResultString) {
        finalResultValue = graphState.finalResultString;
        finalResultTitle = 'Graph Analysis Result';
      } else if (graphState.traversalOrder?.length > 0) {
        finalResultValue = `[${graphState.traversalOrder.join(' ➔ ')}]`;
        finalResultTitle = 'Complete Traversal Path';
      }
    } else if (isDPAlgo) {
      if (algoId === 'knapsack-01') {
        const knapState = playback.currentStep.state as KnapsackStepState;
        finalResultValue = `$${knapState.finalMaxValue} (Items: ${knapState.selectedItemIds?.join(', ') || 'None'})`;
        finalResultTitle = 'Max Knapsack Value';
      } else {
        finalResultValue = 'Matrix Computation Complete';
        finalResultTitle = 'Matrix State';
      }
    } else {
      finalResultValue = `[${[...currentArray].sort((a, b) => a - b).join(', ')}]`;
      finalResultTitle = 'Final Sorted Sequence';
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1">
      {/* Back button */}
      <Link to="/dashboard" className="inline-block mb-4">
        <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
          Back to Algorithms
        </Button>
      </Link>

      {/* Master Visualizer Shell */}
      <VisualizerContainer
        algorithm={algorithm}
        activeTab={activeTab}
        onTabChange={handleTabChange}
        inputSection={
          isGraphAlgo ? (
            <GraphInputPanel
              graph={currentGraph}
              onChangeGraph={setCurrentGraph}
              onReset={() => {
                setCurrentGraph(initialGraphData);
                playback.reset();
              }}
              algorithmId={algorithm.id}
            />
          ) : isDPAlgo ? (
            <DPInputPanel
              algorithmId={algorithm.id}
              capacity={knapsackCapacity}
              items={knapsackItems}
              onChangeCapacity={setKnapsackCapacity}
              onChangeItems={setKnapsackItems}
              onLoadMatrixPreset={(p) => setMatrixPreset(p)}
              onReset={() => {
                setKnapsackCapacity(7);
                setKnapsackItems(defaultKnapsackItems);
                playback.reset();
              }}
            />
          ) : (
            <InputPanel
              initialValue={currentArray.join(', ')}
              onRun={(nums) => setCurrentArray(nums)}
              onReset={() => {
                setCurrentArray([...defaultArray]);
                playback.reset();
              }}
            />
          )
        }
        visualizerCanvas={
          playback.currentStep ? (
            isGraphAlgo ? (
              <GraphCanvas
                state={playback.currentStep.state as GraphStepState}
                isDirected={currentGraph.isDirected}
              />
            ) : isDPAlgo ? (
              <DPTableCanvas
                state={playback.currentStep.state as KnapsackStepState | MatrixStepState}
              />
            ) : (
              <ArrayVisualizerCanvas state={playback.currentStep.state as SortingStepState} />
            )
          ) : (
            <div className="text-slate-400 text-sm">Visualizer Initializing...</div>
          )
        }
        playbackControls={
          <PlaybackController
            currentStepIndex={playback.currentStepIndex}
            totalSteps={playback.totalSteps}
            status={playback.status}
            speed={playback.speed}
            onPlay={playback.play}
            onPause={playback.pause}
            onStepForward={playback.stepForward}
            onStepBackward={playback.stepBackward}
            onReset={playback.reset}
            onJumpToStep={playback.jumpToStep}
            onSpeedChange={playback.setSpeed}
          />
        }
        metricsPanel={
          <MetricsOutputPanel
            metrics={playback.currentMetrics}
            explanation={playback.currentStep?.explanation}
            resultTitle={finalResultTitle}
            resultValue={finalResultValue}
          />
        }
      >
        {/* Secondary Views (Theory, Code, Trace) */}
        {activeTab === 'theory' && details && (
          <div className="space-y-8">
            <AlgorithmTheorySection content={details} />
            <SourceCodeViewer algorithmId={algorithm.id} sourceCode={details.sourceCode} />
          </div>
        )}

        {activeTab === 'trace' && (
          <StepTraceView
            steps={steps as any}
            currentStepIndex={playback.currentStepIndex}
            onSelectStep={playback.jumpToStep}
          />
        )}
      </VisualizerContainer>
    </div>
  );
};
