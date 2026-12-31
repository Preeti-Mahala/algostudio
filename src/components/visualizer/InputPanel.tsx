import React, { useState, useRef } from 'react';
import { 
  Play, 
  Dices, 
  Upload, 
  Trash2, 
  RotateCcw, 
  Sliders,
  AlertTriangle
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface InputPanelProps {
  initialValue?: string;
  onRun: (values: number[]) => void;
  onReset: () => void;
  minVal?: number;
  maxVal?: number;
  defaultSize?: number;
  inputPlaceholder?: string;
}

export const InputPanel: React.FC<InputPanelProps> = ({
  initialValue = '45, 12, 85, 32, 89, 39, 69, 22, 58, 17',
  onRun,
  onReset,
  minVal = 5,
  maxVal = 99,
  defaultSize = 10,
  inputPlaceholder = 'Enter comma-separated numbers (e.g. 25, 10, 60, 45)...',
}) => {
  const [inputText, setInputText] = useState(initialValue);
  const [arraySize, setArraySize] = useState(defaultSize);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const parseNumbers = (text: string): number[] => {
    return text
      .split(/[\s,]+/)
      .map((item) => item.trim())
      .filter((item) => item.length > 0)
      .map(Number)
      .filter((num) => !isNaN(num));
  };

  const handleApply = () => {
    const nums = parseNumbers(inputText);
    if (nums.length < 2) {
      setErrorMsg('Please provide at least 2 valid numbers.');
      return;
    }
    if (nums.length > 30) {
      setErrorMsg('For optimal visual fidelity, please keep array length under 30 elements.');
      return;
    }
    setErrorMsg(null);
    onRun(nums);
  };

  const handleGenerateRandom = () => {
    const randomArr: number[] = [];
    for (let i = 0; i < arraySize; i++) {
      randomArr.push(Math.floor(Math.random() * (maxVal - minVal + 1)) + minVal);
    }
    const formatted = randomArr.join(', ');
    setInputText(formatted);
    setErrorMsg(null);
    onRun(randomArr);
  };

  const handleClear = () => {
    setInputText('');
    setErrorMsg(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        setInputText(content.trim());
        const parsed = parseNumbers(content);
        if (parsed.length >= 2) {
          setErrorMsg(null);
          onRun(parsed);
        } else {
          setErrorMsg('File does not contain enough valid numbers.');
        }
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800/80 shadow-glass space-y-4">
      {/* Top row: Label, Random size slider, Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-primary" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            Input Configuration
          </h3>
        </div>

        {/* Random Generator Slider & Quick Buttons */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Size:</span>
            <input
              type="range"
              min={5}
              max={25}
              value={arraySize}
              onChange={(e) => setArraySize(Number(e.target.value))}
              className="w-20 sm:w-28 h-1.5 bg-slate-200 dark:bg-slate-700 rounded appearance-none accent-primary cursor-pointer"
            />
            <span className="font-mono font-bold text-primary w-4">{arraySize}</span>
          </div>

          <Button
            size="sm"
            variant="outline"
            onClick={handleGenerateRandom}
            leftIcon={<Dices className="w-3.5 h-3.5 text-secondary" />}
            className="text-xs"
          >
            Randomize
          </Button>

          {/* Hidden File Upload Input */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".txt,.csv"
            className="hidden"
          />
          <Button
            size="sm"
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
            leftIcon={<Upload className="w-3.5 h-3.5 text-slate-500" />}
            className="text-xs"
            title="Upload .txt or .csv dataset"
          >
            Upload
          </Button>
        </div>
      </div>

      {/* Manual Input Field */}
      <div>
        <div className="relative">
          <input
            type="text"
            value={inputText}
            onChange={(e) => {
              setInputText(e.target.value);
              if (errorMsg) setErrorMsg(null);
            }}
            placeholder={inputPlaceholder}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-xs"
          />
        </div>

        {/* Validation Error Message */}
        {errorMsg && (
          <p className="flex items-center gap-1.5 text-xs text-red-500 font-medium mt-1.5">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>{errorMsg}</span>
          </p>
        )}
      </div>

      {/* Bottom control row: Clear, Reset, Run Algorithm */}
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={handleClear}
            leftIcon={<Trash2 className="w-3.5 h-3.5" />}
            className="text-xs text-slate-500"
          >
            Clear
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

        <Button
          size="sm"
          variant="primary"
          onClick={handleApply}
          leftIcon={<Play className="w-3.5 h-3.5 fill-white" />}
          className="text-xs font-bold px-5"
        >
          Run Simulation
        </Button>
      </div>
    </div>
  );
};
