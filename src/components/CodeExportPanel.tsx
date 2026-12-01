import { Check, Code2, Copy } from 'lucide-react';
import React, { useState } from 'react';
import { buildCodeSnippets } from '../engine/codeExportEngine';
import type {
  ButtonState,
  GlassmorphismState,
  GradientState,
  NeumorphismState,
  ShadowLayer,
  TextGradientState,
  ToolMode,
} from '../types';

interface CodeExportPanelProps {
  mode: ToolMode;
  gradient: GradientState;
  gradientCss: string;
  glass: GlassmorphismState;
  neu: NeumorphismState;
  shadows: ShadowLayer[];
  btn: ButtonState;
  textGrad: TextGradientState;
}

export function CodeExportPanel({
  mode,
  gradient,
  gradientCss,
  glass,
  neu,
  shadows,
  btn,
  textGrad,
}: CodeExportPanelProps) {
  const [activeFormat, setActiveFormat] = useState<
    'css' | 'tailwind' | 'react' | 'svg' | 'flutter' | 'android'
  >('css');
  const [copied, setCopied] = useState(false);

  const activeCodeMap = buildCodeSnippets({
    mode,
    gradient,
    gradientCss,
    glass,
    neu,
    shadows,
    btn,
    textGrad,
  });

  const activeSnippet = activeCodeMap[activeFormat] || activeCodeMap.css;

  const handleCopy = () => {
    navigator.clipboard.writeText(activeSnippet).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="space-y-4 rounded-3xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-zinc-950/80 p-5 sm:p-6 shadow-lg dark:shadow-xl transition-colors duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-white/[0.08] pb-3">
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
              Code Exporter
            </h3>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Production-ready syntax for Web, Mobile &amp; Vector.
            </p>
          </div>
        </div>

        {/* Format Selector Pills */}
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
          {[
            { id: 'css', label: 'CSS' },
            { id: 'tailwind', label: 'Tailwind' },
            { id: 'react', label: 'React JSX' },
            { id: 'svg', label: 'SVG' },
            { id: 'flutter', label: 'Flutter' },
            { id: 'android', label: 'Android' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setActiveFormat(f.id as any)}
              className={`rounded-full px-3 py-1 text-[11px] font-mono font-medium transition-all cursor-pointer ${
                activeFormat === f.id
                  ? 'bg-zinc-900 dark:bg-zinc-800 text-white font-semibold border border-zinc-800 dark:border-white/10 shadow-xs'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-zinc-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Code Snippet Box */}
      <div className="relative rounded-2xl border border-zinc-200 dark:border-white/[0.06] bg-slate-50 dark:bg-[#050608] p-4">
        <pre className="font-mono text-xs leading-relaxed text-zinc-800 dark:text-zinc-300 overflow-x-auto select-all max-h-48 scrollbar-none">
          <code>{activeSnippet}</code>
        </pre>

        <button
          type="button"
          onClick={handleCopy}
          className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full border border-zinc-300 dark:border-white/10 bg-white/95 dark:bg-zinc-900/90 px-3.5 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 transition-all hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer shadow-md"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-500" />
              <span className="text-emerald-500 font-semibold">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <span>Copy Code</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
