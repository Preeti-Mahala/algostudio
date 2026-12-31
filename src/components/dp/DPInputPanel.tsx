import React from 'react';
import { Sliders, RotateCcw, Plus, Trash2 } from 'lucide-react';
import { KnapsackItem } from '@/types/dp';
import { Button } from '@/components/ui/Button';

interface DPInputPanelProps {
  algorithmId: string;
  // Knapsack props
  capacity?: number;
  items?: KnapsackItem[];
  onChangeCapacity?: (cap: number) => void;
  onChangeItems?: (items: KnapsackItem[]) => void;
  // Matrix presets props
  onLoadMatrixPreset?: (preset: 'preset1' | 'preset2') => void;
  onReset: () => void;
}

export const DPInputPanel: React.FC<DPInputPanelProps> = ({
  algorithmId,
  capacity = 7,
  items = [],
  onChangeCapacity,
  onChangeItems,
  onLoadMatrixPreset,
  onReset,
}) => {
  if (algorithmId === 'knapsack-01') {
    const handleAddItem = () => {
      if (!onChangeItems) return;
      const newId = items.length + 1;
      const newItem: KnapsackItem = {
        id: newId,
        name: `Item ${newId}`,
        weight: Math.floor(Math.random() * 4) + 1,
        value: Math.floor(Math.random() * 20) + 5,
      };
      onChangeItems([...items, newItem]);
    };

    const handleRemoveItem = (id: number) => {
      if (!onChangeItems || items.length <= 2) return;
      onChangeItems(items.filter((item) => item.id !== id));
    };

    return (
      <div className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800/80 shadow-glass space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-primary" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              Knapsack Constraints & Item Manifest
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span>Max Capacity (W):</span>
              <input
                type="range"
                min={4}
                max={12}
                value={capacity}
                onChange={(e) => onChangeCapacity?.(Number(e.target.value))}
                className="w-24 h-1.5 bg-slate-200 dark:bg-slate-700 rounded appearance-none accent-primary cursor-pointer"
              />
              <span className="font-mono font-bold text-primary w-4">{capacity}kg</span>
            </div>

            <Button
              size="sm"
              variant="outline"
              onClick={handleAddItem}
              disabled={items.length >= 6}
              leftIcon={<Plus className="w-3.5 h-3.5 text-secondary" />}
              className="text-xs"
            >
              Add Item
            </Button>

            <Button
              size="sm"
              variant="ghost"
              onClick={onReset}
              leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
              className="text-xs text-slate-500"
            >
              Reset
            </Button>
          </div>
        </div>

        {/* Item Chips / Editors */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
          {items.map((item) => (
            <div
              key={item.id}
              className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 text-xs flex items-center justify-between"
            >
              <div>
                <span className="font-bold text-slate-800 dark:text-slate-200 block">{item.name}</span>
                <span className="text-[11px] font-mono text-slate-500">
                  {item.weight}kg • <strong className="text-emerald-500">${item.value}</strong>
                </span>
              </div>
              {items.length > 2 && (
                <button
                  onClick={() => handleRemoveItem(item.id)}
                  className="text-slate-400 hover:text-red-500 p-1 transition-colors"
                  title="Remove item"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Matrix Presets Input Panel
  return (
    <div className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800/80 shadow-glass flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <Sliders className="w-4 h-4 text-primary" />
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
          Matrix Test Presets
        </h3>
      </div>

      <div className="flex items-center gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => onLoadMatrixPreset?.('preset1')}
          className="text-xs font-semibold"
        >
          Standard 4x4 Network
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => onLoadMatrixPreset?.('preset2')}
          className="text-xs font-semibold"
        >
          Dense 4x4 Graph
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={onReset}
          leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
          className="text-xs text-slate-500"
        >
          Reset
        </Button>
      </div>
    </div>
  );
};
