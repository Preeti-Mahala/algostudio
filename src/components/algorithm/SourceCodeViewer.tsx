import React, { useState } from 'react';
import { Copy, Check, Download, Terminal } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface SourceCodeViewerProps {
  algorithmId: string;
  sourceCode: {
    c: string;
    cpp: string;
    java: string;
    python: string;
    javascript: string;
  };
}

type SupportedLanguage = 'c' | 'cpp' | 'java' | 'python' | 'javascript';

const LANGUAGES: { id: SupportedLanguage; label: string; ext: string }[] = [
  { id: 'python', label: 'Python', ext: 'py' },
  { id: 'cpp', label: 'C++', ext: 'cpp' },
  { id: 'java', label: 'Java', ext: 'java' },
  { id: 'c', label: 'C', ext: 'c' },
  { id: 'javascript', label: 'JavaScript', ext: 'js' },
];

export const SourceCodeViewer: React.FC<SourceCodeViewerProps> = ({
  algorithmId,
  sourceCode,
}) => {
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentCode = sourceCode[selectedLang] || '';
  const currentLangMeta = LANGUAGES.find((l) => l.id === selectedLang)!;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([currentCode], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${algorithmId}.${currentLangMeta.ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const lines = currentCode.split('\n');

  return (
    <div className="glass-card rounded-2xl border border-slate-200/80 dark:border-slate-800/80 overflow-hidden shadow-glass">
      
      {/* Top Header: Language Tabs & Action buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 sm:px-4 bg-slate-100/70 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          <Terminal className="w-4 h-4 text-primary mr-1 shrink-0" />
          {LANGUAGES.map((lang) => (
            <button
              key={lang.id}
              onClick={() => setSelectedLang(lang.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedLang === lang.id
                  ? 'bg-primary text-white shadow-xs font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-800'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={handleCopy}
            leftIcon={copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            className="text-xs"
          >
            {copied ? 'Copied!' : 'Copy Code'}
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={handleDownload}
            leftIcon={<Download className="w-3.5 h-3.5" />}
            className="text-xs"
            title={`Download ${algorithmId}.${currentLangMeta.ext}`}
          >
            Download
          </Button>
        </div>
      </div>

      {/* Code Display Stage */}
      <div className="p-4 bg-slate-950 text-slate-100 font-mono text-xs sm:text-sm overflow-x-auto max-h-[500px]">
        <table className="border-collapse w-full">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx} className="hover:bg-slate-900/60 leading-relaxed">
                <td className="text-slate-600 select-none pr-4 text-right align-top w-8 text-xs font-mono">
                  {idx + 1}
                </td>
                <td className="whitespace-pre text-slate-200">
                  {line || ' '}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
