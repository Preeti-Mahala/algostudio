import React from 'react';
import { motion } from 'framer-motion';
import { GraphStepState } from '@/types/graph';
import { Layers } from 'lucide-react';

interface GraphCanvasProps {
  state: GraphStepState;
  isDirected?: boolean;
}

export const GraphCanvas: React.FC<GraphCanvasProps> = ({ state, isDirected = false }) => {
  const {
    nodes,
    edges,
    visitedNodes,
    activeNode,
    activeEdge,
    highlightedEdges,
    discardedEdges = [],
    distances,
    dataStructureName,
    dataStructureItems = [],
    traversalOrder,
  } = state;

  // Node position map
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  return (
    <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-6 min-h-[380px] sm:min-h-[440px]">
      
      {/* Interactive SVG Canvas Area */}
      <div className="relative flex-1 w-full h-[320px] sm:h-[400px] bg-slate-950/40 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 overflow-hidden flex items-center justify-center p-2">
        <svg
          viewBox="0 0 600 320"
          className="w-full h-full max-h-[360px] select-none"
        >
          <defs>
            {/* Arrowhead marker for directed graphs */}
            <marker
              id="arrowhead"
              markerWidth="8"
              markerHeight="6"
              refX="18"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 8 3, 0 6" fill="currentColor" className="text-slate-400" />
            </marker>
            <marker
              id="arrowhead-highlight"
              markerWidth="8"
              markerHeight="6"
              refX="18"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 8 3, 0 6" fill="#10B981" />
            </marker>
            <marker
              id="arrowhead-active"
              markerWidth="8"
              markerHeight="6"
              refX="18"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 8 3, 0 6" fill="#06B6D4" />
            </marker>
          </defs>

          {/* Render Graph Edges */}
          {edges.map((edge) => {
            const u = nodeMap.get(edge.source);
            const v = nodeMap.get(edge.target);
            if (!u || !v) return null;

            const isHighlighted = highlightedEdges.includes(edge.id);
            const isActive = activeEdge === edge.id;
            const isDiscarded = discardedEdges.includes(edge.id);

            let strokeColor = 'rgba(148, 163, 184, 0.4)'; // slate-400
            let strokeWidth = 2;
            let strokeDash = '';
            let marker = isDirected ? 'url(#arrowhead)' : undefined;

            if (isActive) {
              strokeColor = '#06B6D4'; // cyan-500
              strokeWidth = 3.5;
              strokeDash = '6 3';
              if (isDirected) marker = 'url(#arrowhead-active)';
            } else if (isHighlighted) {
              strokeColor = '#10B981'; // emerald-500
              strokeWidth = 3.5;
              if (isDirected) marker = 'url(#arrowhead-highlight)';
            } else if (isDiscarded) {
              strokeColor = '#EF4444'; // red-500
              strokeWidth = 2;
              strokeDash = '4 4';
            }

            const midX = (u.x + v.x) / 2;
            const midY = (u.y + v.y) / 2;

            return (
              <g key={edge.id} className="transition-all duration-300">
                <line
                  x1={u.x}
                  y1={u.y}
                  x2={v.x}
                  y2={v.y}
                  stroke={strokeColor}
                  strokeWidth={strokeWidth}
                  strokeDasharray={strokeDash}
                  markerEnd={marker}
                  className="transition-colors duration-200"
                />
                {/* Weight badge */}
                {edge.weight !== undefined && (
                  <g transform={`translate(${midX}, ${midY})`}>
                    <rect
                      x="-11"
                      y="-10"
                      width="22"
                      height="20"
                      rx="6"
                      className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700"
                      strokeWidth="1"
                    />
                    <text
                      textAnchor="middle"
                      dy="4"
                      className="text-[11px] font-mono font-bold fill-slate-700 dark:fill-slate-300 select-none"
                    >
                      {edge.weight}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Render Graph Nodes */}
          {nodes.map((node) => {
            const isVisited = visitedNodes.includes(node.id);
            const isActive = activeNode === node.id;
            const dist = distances?.[node.id];

            let circleFill = '#1E293B'; // slate-800
            let strokeColor = '#6366F1'; // indigo-500
            let textColor = '#F8FAFC';

            if (isActive) {
              circleFill = '#F59E0B'; // amber-500
              strokeColor = '#FDE68A';
              textColor = '#0F172A';
            } else if (isVisited) {
              circleFill = '#10B981'; // emerald-500
              strokeColor = '#A7F3D0';
              textColor = '#0F172A';
            }

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                className="transition-all duration-300 cursor-pointer"
              >
                {/* Pulse ring on active */}
                {isActive && (
                  <circle
                    r="26"
                    className="fill-amber-400/20 animate-ping"
                  />
                )}

                {/* Main Node Circle */}
                <circle
                  r="20"
                  fill={circleFill}
                  stroke={strokeColor}
                  strokeWidth="2.5"
                  className="transition-colors duration-200 filter drop-shadow-md"
                />

                {/* Node Label */}
                <text
                  textAnchor="middle"
                  dy="5"
                  className="text-xs font-bold font-mono select-none"
                  fill={textColor}
                >
                  {node.label}
                </text>

                {/* Distance Badge for Dijkstra */}
                {dist !== undefined && (
                  <g transform="translate(0, -26)">
                    <rect
                      x="-14"
                      y="-9"
                      width="28"
                      height="16"
                      rx="4"
                      className="fill-slate-900 stroke-cyan-500"
                      strokeWidth="1"
                    />
                    <text
                      textAnchor="middle"
                      dy="3"
                      className="text-[10px] font-mono font-bold fill-cyan-400"
                    >
                      {dist === Infinity ? '∞' : dist}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Side-Car Inspector: Live Queue / Stack / In-Degree State */}
      <div className="w-full lg:w-72 glass-card rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800/80 space-y-4 self-stretch flex flex-col justify-between">
        <div>
          {/* Data Structure Header */}
          <div className="flex items-center gap-2 pb-2.5 mb-3 border-b border-slate-200 dark:border-slate-800">
            <Layers className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              {dataStructureName || 'Active State'}
            </span>
          </div>

          {/* Item List / Buffer */}
          <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1">
            {dataStructureItems.length > 0 ? (
              dataStructureItems.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/70 border border-slate-200/60 dark:border-slate-700/60 text-xs font-mono text-slate-800 dark:text-slate-200 flex items-center justify-between"
                >
                  <span>{item}</span>
                  {idx === 0 && (
                    <span className="text-[9px] px-1.5 py-0.2 rounded bg-primary/20 text-primary font-bold">
                      FRONT
                    </span>
                  )}
                </motion.div>
              ))
            ) : (
              <p className="text-xs text-slate-400 italic py-2">Buffer is currently empty.</p>
            )}
          </div>
        </div>

        {/* Traversal sequence */}
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-1.5">
            Explored Sequence
          </span>
          <div className="flex flex-wrap gap-1">
            {traversalOrder.length > 0 ? (
              traversalOrder.map((node, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 rounded-md text-xs font-mono font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                >
                  {node}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-400">-</span>
            )}
          </div>
        </div>

        {/* Legend */}
        <div className="pt-2 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center gap-3 text-[10px] text-slate-500 font-medium">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Active
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Visited/MST
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" /> Evaluating
          </span>
        </div>
      </div>

    </div>
  );
};
