import React, { useState } from 'react';
import { Plus, RotateCcw, Network } from 'lucide-react';
import { GraphData } from '@/types/graph';
import { STANDARD_WEIGHTED_GRAPH, DAG_TOPO_GRAPH, TRAVERSAL_GRAPH } from '@/algorithms/graph/graphPresets';
import { Button } from '@/components/ui/Button';

interface GraphInputPanelProps {
  graph: GraphData;
  onChangeGraph: (graph: GraphData) => void;
  onReset: () => void;
  algorithmId: string;
}

export const GraphInputPanel: React.FC<GraphInputPanelProps> = ({
  graph,
  onChangeGraph,
  onReset,
  algorithmId,
}) => {
  const [sourceNode, setSourceNode] = useState(graph.nodes[0]?.id || 'A');
  const [targetNode, setTargetNode] = useState(graph.nodes[1]?.id || 'B');
  const [edgeWeight, setEdgeWeight] = useState(3);

  const handleAddNode = () => {
    // Generate next letter label
    const charCode = 65 + graph.nodes.length; // 65 = 'A'
    const newId = String.fromCharCode(charCode <= 90 ? charCode : 65) + (graph.nodes.length > 25 ? graph.nodes.length : '');
    
    // Position randomly within canvas bounds
    const newX = Math.floor(Math.random() * 400) + 80;
    const newY = Math.floor(Math.random() * 200) + 60;

    const newNodes = [...graph.nodes, { id: newId, label: newId, x: newX, y: newY }];
    onChangeGraph({
      ...graph,
      nodes: newNodes,
    });
  };

  const handleAddEdge = () => {
    if (sourceNode === targetNode) return;
    const edgeId = `e-${sourceNode}${targetNode}-${Date.now().toString().slice(-4)}`;
    const newEdges = [
      ...graph.edges,
      {
        id: edgeId,
        source: sourceNode,
        target: targetNode,
        weight: Number(edgeWeight),
        directed: graph.isDirected,
      },
    ];
    onChangeGraph({
      ...graph,
      edges: newEdges,
    });
  };

  const handleLoadPreset = (presetType: 'weighted' | 'dag' | 'traversal') => {
    if (presetType === 'weighted') onChangeGraph(STANDARD_WEIGHTED_GRAPH);
    else if (presetType === 'dag') onChangeGraph(DAG_TOPO_GRAPH);
    else onChangeGraph(TRAVERSAL_GRAPH);
  };

  return (
    <div className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800/80 shadow-glass space-y-4">
      
      {/* Top Header & Presets */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Network className="w-4 h-4 text-primary" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            Interactive Graph Builder
          </h3>
        </div>

        {/* Quick Presets */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 font-medium">Presets:</span>
          {algorithmId === 'topological-sort' ? (
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleLoadPreset('dag')}
              className="text-xs font-semibold"
            >
              DAG Graph
            </Button>
          ) : (
            <>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleLoadPreset('weighted')}
                className="text-xs font-semibold"
              >
                Weighted Network
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleLoadPreset('traversal')}
                className="text-xs font-semibold"
              >
                Simple Graph
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Node & Edge Creation Controls */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-1">
        {/* Add Vertex Button */}
        <div className="md:col-span-3">
          <Button
            size="md"
            variant="glass"
            onClick={handleAddNode}
            leftIcon={<Plus className="w-4 h-4 text-primary" />}
            className="w-full text-xs font-bold justify-center"
          >
            Add Vertex ({graph.nodes.length})
          </Button>
        </div>

        {/* Add Edge Form */}
        <div className="md:col-span-9 flex flex-wrap items-center gap-2">
          {/* Source Select */}
          <select
            value={sourceNode}
            onChange={(e) => setSourceNode(e.target.value)}
            className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono font-bold"
          >
            {graph.nodes.map((n) => (
              <option key={n.id} value={n.id}>From {n.label}</option>
            ))}
          </select>

          <span className="text-xs text-slate-400 font-bold">➔</span>

          {/* Target Select */}
          <select
            value={targetNode}
            onChange={(e) => setTargetNode(e.target.value)}
            className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono font-bold"
          >
            {graph.nodes.map((n) => (
              <option key={n.id} value={n.id}>To {n.label}</option>
            ))}
          </select>

          {/* Weight Input */}
          <div className="flex items-center gap-1">
            <span className="text-xs text-slate-400">Weight:</span>
            <input
              type="number"
              min={1}
              max={99}
              value={edgeWeight}
              onChange={(e) => setEdgeWeight(Number(e.target.value))}
              className="w-16 px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono text-center"
            />
          </div>

          {/* Add Edge CTA */}
          <Button
            size="sm"
            variant="outline"
            onClick={handleAddEdge}
            leftIcon={<Plus className="w-3.5 h-3.5 text-secondary" />}
            className="text-xs"
          >
            Connect Edge
          </Button>

          {/* Reset button */}
          <Button
            size="sm"
            variant="ghost"
            onClick={onReset}
            leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
            className="text-xs text-slate-500 ml-auto"
          >
            Reset
          </Button>
        </div>
      </div>

    </div>
  );
};
