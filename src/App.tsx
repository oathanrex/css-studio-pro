import React, { useEffect, useMemo, useState } from 'react';
import { AccessibilityStudio } from './components/AccessibilityStudio';
import { ButtonControls } from './components/ButtonControls';
import { CodeExportPanel } from './components/CodeExportPanel';
import { ColorWheelStudio } from './components/ColorWheelStudio';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { GlassmorphismControls } from './components/GlassmorphismControls';
import { GradientControls } from './components/GradientControls';
import { ImageExtractStudio } from './components/ImageExtractStudio';
import { LiveCanvas } from './components/LiveCanvas';
import { Navbar } from './components/Navbar';
import { NeumorphismControls } from './components/NeumorphismControls';
import { ProBundleModal } from './components/ProBundleModal';
import { SeoEducationalContent } from './components/SeoEducationalContent';
import { ShadowControls } from './components/ShadowControls';
import { TextGradientControls } from './components/TextGradientControls';
import { TrendingPalettesGrid } from './components/TrendingPalettesGrid';
import { buildCodeSnippets } from './engine/codeExportEngine';
import { buildGradientCss, generateRandomGradient } from './engine/gradientEngine';
import { exportGradientToPng } from './engine/pngExporter';
import {
  buildRelativeHref,
  canonicalUrlForSlug,
  parseRoutePath,
  TOOL_ROUTE_BY_MODE,
  slugifyPresetName,
} from './routes';
import type {
  ButtonState,
  GlassmorphismState,
  GradientState,
  NeumorphismState,
  PalettePreset,
  ShadowLayer,
  TextGradientState,
  ToolMode,
} from './types';

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps = {}) {
  const initialRoute = useMemo(() => {
    const path = initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
    return parseRoutePath(path);
  }, [initialPath]);

  const [activeMode, setActiveMode] = useState<ToolMode>(initialRoute.mode);
  const [currentRoutePath, setCurrentRoutePath] = useState<string>(
    initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/')
  );
  const [copied, setCopied] = useState(false);
  const [isProModalOpen, setIsProModalOpen] = useState(false);
  const [inspectedPalette, setInspectedPalette] = useState<string[] | null>(null);

  const activeRouteInfo = useMemo(() => parseRoutePath(currentRoutePath), [currentRoutePath]);

  // Top 1% Architectural Signature Gradient (Liquid Titanium & Obsidian) — also supports ?palette= or ?c1=&c2= deep links & /gradients/<slug>/
  const [gradient, setGradient] = useState<GradientState>(() => {
    if (initialRoute.presetMeta) {
      const pr = initialRoute.presetMeta.preset;
      return {
        type: 'linear',
        angle: pr.angle,
        radialShape: 'circle',
        radialPosition: 'center',
        colorSpace: 'oklch',
        stops: pr.stops,
      };
    }

    const params =
      typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();
    const paletteParam = params.get('palette');
    const c1 = params.get('c1');
    const c2 = params.get('c2');
    const rawColors = paletteParam
      ? paletteParam.split(',').map((s) => s.trim()).filter(Boolean)
      : c1 && c2
      ? [c1.trim(), c2.trim()]
      : [];
    const hexStops = rawColors
      .map((c) => (c.startsWith('#') ? c : `#${c}`))
      .filter((c) => /^#[0-9a-fA-F]{3,8}$/.test(c));

    const stops =
      hexStops.length >= 2
        ? hexStops.map((color, idx) => ({
            id: String(idx + 1),
            color,
            position: Math.round((idx / (hexStops.length - 1)) * 100),
          }))
        : [
            { id: '1', color: '#090a0f', position: 0 },
            { id: '2', color: '#1a202c', position: 40 },
            { id: '3', color: '#334155', position: 75 },
            { id: '4', color: '#94a3b8', position: 100 },
          ];

    return {
      type: 'linear',
      angle: 135,
      radialShape: 'circle',
      radialPosition: 'center',
      colorSpace: 'oklch',
      stops,
    };
  });

  // Glassmorphism Optics State
  const [glass, setGlass] = useState<GlassmorphismState>({
    blur: 20,
    opacity: 12,
    color: '#ffffff',
    borderColor: 'rgba(255, 255, 255, 0.15)',
    borderWidth: 1,
    borderRadius: 16,
    hasShadow: true,
  });

  // Neumorphism Tactile State
  const [neu, setNeu] = useState<NeumorphismState>({
    shape: 'flat',
    size: 200,
    radius: 32,
    distance: 14,
    blur: 28,
    baseColor: '#0b0c10',
  });

  // Multi-Layer Shadow Physics State
  const [shadows, setShadows] = useState<ShadowLayer[]>([
    { id: '1', x: 0, y: 16, blur: 32, spread: -8, color: 'rgba(0, 0, 0, 0.6)', inset: false },
    { id: '2', x: 0, y: 4, blur: 8, spread: -2, color: 'rgba(0, 0, 0, 0.4)', inset: false },
  ]);

  // Executive CTA Button State
  const [btn, setBtn] = useState<ButtonState>({
    text: 'Deploy to Production →',
    gradientAngle: 135,
    colorStart: '#18181b',
    colorEnd: '#27272a',
    textColor: '#ffffff',
    borderRadius: 10,
    paddingY: 13,
    paddingX: 28,
    fontSize: 14,
    hoverEffect: 'shine',
  });

  // Architectural Typography State
  const [textGrad, setTextGrad] = useState<TextGradientState>({
    text: 'CRAFT WITH ARCHITECTURAL PRECISION',
    angle: 135,
    colorStart: '#ffffff',
    colorMiddle: '#cbd5e1',
    colorEnd: '#64748b',
    fontSize: 40,
    fontWeight: 800,
    hasShadow: true,
  });

  const gradientCss = useMemo(() => buildGradientCss(gradient), [gradient]);
  const currentPalette = useMemo(() => gradient.stops.map((s) => s.color), [gradient.stops]);

  const handleRandomize = () => {
    setGradient(generateRandomGradient());
  };

  const handleCopyCss = () => {
    const snippets = buildCodeSnippets({
      mode: activeMode,
      gradient,
      gradientCss,
      glass,
      neu,
      shadows,
      btn,
      textGrad,
    });

    navigator.clipboard.writeText(snippets.css).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleDownloadPng = () => {
    exportGradientToPng(gradient, 3840, 2160);
  };

  const syncBrowserRoute = (slug: string, nextMode?: ToolMode) => {
    if (typeof window === 'undefined') return;
    const relUrl = buildRelativeHref(slug, activeRouteInfo.depth);
    try {
      window.history.pushState(null, '', relUrl);
    } catch {
      // Ignore if sandboxed history
    }
    const newPath = window.location.pathname;
    setCurrentRoutePath(newPath);
    if (nextMode) setActiveMode(nextMode);
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPopState = () => {
      const next = parseRoutePath(window.location.pathname);
      setCurrentRoutePath(window.location.pathname);
      setActiveMode(next.mode);
      if (next.presetMeta) {
        const pr = next.presetMeta.preset;
        setGradient((prev) => ({
          ...prev,
          type: 'linear',
          angle: pr.angle,
          stops: pr.stops,
        }));
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.title = activeRouteInfo.meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', activeRouteInfo.meta.description);
    const canonEl = document.querySelector('link[rel="canonical"]');
    if (canonEl) canonEl.setAttribute('href', canonicalUrlForSlug(activeRouteInfo.slug));
  }, [activeRouteInfo]);

  const handleSelectMode = (mode: ToolMode) => {
    setActiveMode(mode);
    const targetSlug = TOOL_ROUTE_BY_MODE[mode]?.slug ?? '';
    syncBrowserRoute(targetSlug, mode);
  };

  const handleSelectPalette = (preset: PalettePreset) => {
    setGradient({
      type: 'linear',
      angle: preset.angle,
      radialShape: 'circle',
      radialPosition: 'center',
      colorSpace: 'oklch',
      stops: preset.stops,
    });
    setActiveMode('gradient');
    syncBrowserRoute(`gradients/${slugifyPresetName(preset)}`, 'gradient');
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Bridge colors from Color Wheel or Image Extractor directly into the Gradient Studio
  const handleApplyColorsToGradient = (hexColors: string[]) => {
    if (!hexColors || hexColors.length === 0) return;
    const step = 100 / Math.max(1, hexColors.length - 1);
    const newStops = hexColors.map((hex, idx) => ({
      id: String(idx + 1),
      color: hex,
      position: Math.round(idx * step),
    }));

    setGradient({
      ...gradient,
      stops: newStops,
    });
    setActiveMode('gradient');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInspectContrast = (hexColors: string[]) => {
    if (!hexColors || hexColors.length === 0) return;
    setInspectedPalette([...hexColors]);
    setActiveMode('accessibility');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-slate-50 dark:bg-[#08090d] text-zinc-900 dark:text-zinc-100 transition-colors duration-200">
      <Navbar
        activeMode={activeMode}
        onSelectMode={handleSelectMode}
        onRandomize={handleRandomize}
        onCopyCss={handleCopyCss}
        onDownloadPng={handleDownloadPng}
        onOpenProModal={() => setIsProModalOpen(true)}
        copied={copied}
      />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 p-4 sm:p-6 lg:p-8 pb-28 xl:pb-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-200/80 dark:border-white/[0.06] pb-3">
          <h1 className="text-lg sm:text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            {activeRouteInfo.meta.h1}
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {activeRouteInfo.meta.subhead}
          </p>
        </div>

        {activeRouteInfo.presetMeta && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/70 dark:bg-zinc-900/50 px-4 py-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-zinc-900 dark:text-white">
                {activeRouteInfo.presetMeta.preset.name}
              </span>
              <span className="text-zinc-400">·</span>
              <span className="font-mono text-zinc-600 dark:text-zinc-300">
                {activeRouteInfo.presetMeta.preset.stops.map((s) => s.color.toUpperCase()).join(' → ')}
              </span>
            </div>
            <a
              href={buildRelativeHref('gradient-presets', activeRouteInfo.depth)}
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey) {
                  e.preventDefault();
                  handleSelectMode('palettes');
                }
              }}
              className="font-semibold text-sky-600 dark:text-sky-400 hover:underline"
            >
              Browse All 18 Presets →
            </a>
          </div>
        )}
        {/* Full-Width Flagship Suite Views */}
        {activeMode === 'color-wheel' && (
          <ColorWheelStudio onApplyToGradient={handleApplyColorsToGradient} />
        )}

        {activeMode === 'image-extract' && (
          <ImageExtractStudio onApplyToGradient={handleApplyColorsToGradient} />
        )}

        {activeMode === 'accessibility' && (
          <AccessibilityStudio
            currentPalette={inspectedPalette || currentPalette}
            inspectedPalette={inspectedPalette}
          />
        )}

        {/* Standard Split Workspace: Live Canvas & Controls (for gradients, glass, neu, shadows, buttons, text, palettes) */}
        {activeMode !== 'color-wheel' && activeMode !== 'image-extract' && activeMode !== 'accessibility' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Canvas Preview (7 cols) */}
            <div className="flex flex-col gap-4 lg:col-span-7">
              <LiveCanvas
                mode={activeMode}
                gradient={gradient}
                gradientCss={gradientCss}
                glass={glass}
                neu={neu}
                shadows={shadows}
                btn={btn}
                textGrad={textGrad}
                onCopyCss={handleCopyCss}
                copied={copied}
                onRandomize={handleRandomize}
                onDownloadPng={handleDownloadPng}
              />

              {/* Code Export Box under canvas */}
              <CodeExportPanel
                mode={activeMode}
                gradient={gradient}
                gradientCss={gradientCss}
                glass={glass}
                neu={neu}
                shadows={shadows}
                btn={btn}
                textGrad={textGrad}
              />
            </div>

            {/* Control Dock (5 cols) */}
            <div className="lg:col-span-5">
              {activeMode === 'gradient' && (
                <GradientControls
                  state={gradient}
                  onChange={setGradient}
                  onRandomize={handleRandomize}
                />
              )}

              {activeMode === 'glassmorphism' && (
                <GlassmorphismControls state={glass} onChange={setGlass} />
              )}

              {activeMode === 'neumorphism' && (
                <NeumorphismControls state={neu} onChange={setNeu} />
              )}

              {activeMode === 'shadow' && (
                <ShadowControls shadows={shadows} onChange={setShadows} />
              )}

              {activeMode === 'button' && (
                <ButtonControls state={btn} onChange={setBtn} />
              )}

              {activeMode === 'text' && (
                <TextGradientControls state={textGrad} onChange={setTextGrad} />
              )}

              {activeMode === 'palettes' && (
                <TrendingPalettesGrid
                  onSelectPalette={handleSelectPalette}
                  onInspectContrast={handleInspectContrast}
                  onOpenProModal={() => setIsProModalOpen(true)}
                  currentGradient={gradient}
                  currentDepth={activeRouteInfo.depth}
                />
              )}
            </div>
          </div>
        )}

        {/* Curated Gallery Section (Rendered below if on standard modes) */}
        {activeMode !== 'palettes' && activeMode !== 'color-wheel' && activeMode !== 'image-extract' && activeMode !== 'accessibility' && (
          <TrendingPalettesGrid
            onSelectPalette={handleSelectPalette}
            onInspectContrast={handleInspectContrast}
            onOpenProModal={() => setIsProModalOpen(true)}
            currentGradient={gradient}
            currentDepth={activeRouteInfo.depth}
          />
        )}

        {/* Technical Architectural Knowledge Base (route-specialized SSR content) */}
        <SeoEducationalContent activeMode={activeMode} />

        {/* FAQ Accordion Section */}
        <FaqSection activeMode={activeMode} />
      </main>

      <Footer
        currentDepth={activeRouteInfo.depth}
        onNavigateSlug={(slug) => {
          const parsed = parseRoutePath(slug ? `/${slug}/` : '/');
          setActiveMode(parsed.mode);
          syncBrowserRoute(slug, parsed.mode);
          if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* 500+ Executive Tokens Pro Modal */}
      <ProBundleModal
        isOpen={isProModalOpen}
        onClose={() => setIsProModalOpen(false)}
      />
    </div>
  );
}
