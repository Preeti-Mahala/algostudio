import React from 'react';
import { motion } from 'framer-motion';
import { KnapsackStepState, MatrixStepState } from '@/types/dp';
import { Calculator, Sparkles, CheckCircle2 } from 'lucide-react';
import { INF } from '@/algorithms/dp/floydWarshall';

interface DPTableCanvasProps {
  state: KnapsackStepState | MatrixStepState;
}

export const DPTableCanvas: React.FC<DPTableCanvasProps> = ({ state }) => {
  if (state.type === 'knapsack') {
    const { items, capacity, dpTable, highlightedCells, formulaText, selectedItemIds } = state;

    return (
      <div className="w-full flex flex-col items-center justify-between gap-4 select-none min-h-[340px]">
        {/* Dynamic Recurrence Formula Callout */}
        <div className="w-full p-3 rounded-xl bg-primary/10 border border-primary/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
          <div className="flex items-center gap-2 text-primary font-bold">
            <Calculator className="w-4 h-4 shrink-0" />
            <span>Recurrence Formula:</span>
          </div>
          <span className="text-slate-800 dark:text-slate-200 font-semibold truncate">
            {formulaText || 'dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w - wt[i]])'}
          </span>
        </div>

        {/* 2D Knapsack Table */}
        <div className="w-full overflow-x-auto pb-2">
          <table className="border-collapse mx-auto text-xs font-mono">
            <thead>
              <tr>
                <th className="p-2 border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 text-slate-500 font-sans font-bold text-left sticky left-0 z-10">
                  Item (wt, val)
                </th>
                {Array.from({ length: capacity + 1 }).map((_, c) => (
                  <th
                    key={c}
                    className="p-2 w-10 sm:w-12 text-center border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 font-bold"
                  >
                    w={c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dpTable.map((row, r) => {
                const item = r > 0 ? items[r - 1] : null;
                const isSelected = item && selectedItemIds?.includes(item.id);

                return (
                  <tr key={r} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="p-2 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 font-sans font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap sticky left-0 z-10 flex items-center gap-1.5">
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 inline" />}
                      <span>{r === 0 ? '0: (Base 0)' : `${item!.id}: ${item!.name} (${item!.weight}kg, $${item!.value})`}</span>
                    </td>

                    {row.map((val, c) => {
                      const highlight = highlightedCells.find((h) => h.r === r && h.c === c);
                      let cellStyle = 'bg-white/60 dark:bg-slate-900/60 text-slate-800 dark:text-slate-200';

                      if (highlight?.role === 'current') {
                        cellStyle = 'bg-amber-400 text-slate-950 font-black ring-2 ring-amber-300 scale-105 shadow-md z-10';
                      } else if (highlight?.role === 'exclude') {
                        cellStyle = 'bg-cyan-500/20 text-cyan-400 font-bold border border-cyan-500/40';
                      } else if (highlight?.role === 'include') {
                        cellStyle = 'bg-purple-500/20 text-purple-400 font-bold border border-purple-500/40';
                      } else if (highlight?.role === 'updated') {
                        cellStyle = 'bg-emerald-500 text-white font-extrabold shadow-sm';
                      }

                      return (
                        <td
                          key={c}
                          className={`p-2 text-center border border-slate-200 dark:border-slate-800 transition-all duration-150 ${cellStyle}`}
                        >
                          {val}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Selected Items Summary */}
        {selectedItemIds && selectedItemIds.length > 0 && (
          <div className="w-full flex items-center justify-between p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Optimal Knapsack Subset Included:
            </span>
            <div className="flex items-center gap-1.5">
              {selectedItemIds.map((id) => (
                <span key={id} className="px-2 py-0.5 rounded bg-emerald-500 text-white font-bold font-mono">
                  Item {id}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Matrix View (Warshall / Floyd-Warshall)
  const { vertices, matrix2D, k, highlightedCells, formulaText, isBooleanMatrix } = state;

  return (
    <div className="w-full flex flex-col items-center justify-between gap-4 select-none min-h-[340px]">
      {/* Formula & Intermediate Pivot Callout */}
      <div className="w-full p-3 rounded-xl bg-primary/10 border border-primary/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
        <div className="flex items-center gap-2 text-primary font-bold">
          <Calculator className="w-4 h-4 shrink-0" />
          <span>Pivot Vertex k = {k !== null ? `${k} (${vertices[k]})` : 'None'}</span>
        </div>
        <span className="text-slate-800 dark:text-slate-200 font-semibold truncate">
          {formulaText || 'Evaluating intermediate paths'}
        </span>
      </div>

      {/* 2D Matrix Table */}
      <div className="w-full overflow-x-auto pb-2 flex justify-center">
        <table className="border-collapse text-xs font-mono">
          <thead>
            <tr>
              <th className="p-2 border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 text-slate-500 font-sans font-bold">
                From \ To
              </th>
              {vertices.map((v, c) => (
                <th
                  key={c}
                  className={`p-2 w-12 text-center border border-slate-200 dark:border-slate-800 font-bold ${
                    k === c ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {v}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix2D.map((row, r) => (
              <tr key={r}>
                <td
                  className={`p-2 border border-slate-200 dark:border-slate-800 font-sans font-bold text-center ${
                    k === r ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {vertices[r]}
                </td>
                {row.map((val, c) => {
                  const highlight = highlightedCells.find((h) => h.r === r && h.c === c);
                  let cellStyle = 'bg-white/60 dark:bg-slate-900/60 text-slate-800 dark:text-slate-200';

                  if (highlight?.role === 'current') {
                    cellStyle = 'bg-amber-400 text-slate-950 font-black ring-2 ring-amber-300 scale-105 shadow-md z-10';
                  } else if (highlight?.role === 'row-k' || highlight?.role === 'col-k') {
                    cellStyle = 'bg-cyan-500/20 text-cyan-400 font-bold border border-cyan-500/40';
                  } else if (val === 1 && isBooleanMatrix) {
                    cellStyle = 'bg-emerald-500/15 text-emerald-500 font-bold';
                  }

                  // Display value
                  const displayVal = val === INF ? '∞' : val;

                  return (
                    <motion.td
                      key={c}
                      layout
                      className={`p-2.5 text-center border border-slate-200 dark:border-slate-800 transition-colors duration-150 ${cellStyle}`}
                    >
                      {displayVal}
                    </motion.td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 text-xs text-slate-500 pt-2 border-t border-slate-200 dark:border-slate-800/80">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-amber-400 inline-block" /> Active Cell (i, j)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-cyan-500/30 inline-block" /> Row k / Col k Pivots
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-emerald-500/30 inline-block" /> Reached / Optimal
        </span>
      </div>
    </div>
  );
};
