import {
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import type { ToolMode } from '../types';
import { MobileBottomDock } from './MobileBottomDock';
import { MobileToolDrawer, WORKSPACE_TOOLS } from './MobileToolDrawer';

interface NavbarProps {
  activeMode: ToolMode;
  onSelectMode: (mode: ToolMode) => void;
  onRandomize: () => void;
  onCopyCss: () => void;
  onDownloadPng: () => void;
  onOpenProModal?: () => void;
  copied: boolean;
}

export function Navbar({
  activeMode,
  onSelectMode,
  onRandomize,
  onCopyCss,
  onDownloadPng,
  onOpenProModal,
  copied,
}: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 dark:border-white/[0.08] bg-white/90 dark:bg-[#090a0f]/90 backdrop-blur-xl px-4 py-2.5 transition-colors duration-200">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3">
          {/* Brand Identity */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-zinc-900 dark:bg-gradient-to-b dark:from-zinc-800 dark:to-zinc-950 border border-zinc-800 dark:border-white/10 shadow-xs">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#f4f4f5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="#a1a1aa" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="#e4e4e7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm tracking-tight text-zinc-900 dark:text-zinc-100 uppercase">
                  CSS Studio
                </span>
                <span className="rounded-full bg-zinc-200 dark:bg-zinc-800/90 border border-zinc-300 dark:border-white/10 px-2 py-0.5 text-[9px] font-mono font-semibold text-zinc-800 dark:text-zinc-300 tracking-wider">
                  PRO
                </span>
              </div>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-normal hidden 2xl:block">
                Visual Design Workstation by <span className="text-zinc-800 dark:text-zinc-200 font-medium">Oathan Rex</span>
              </p>
            </div>
          </div>

          {/* Desktop Only: High-Precision Fluid Segmented Navigation Tabs (Fits cleanly inside xl 1280px-1440px viewports) */}
          <nav className="hidden xl:flex items-center gap-0.5 rounded-full border border-zinc-200/90 dark:border-white/[0.08] bg-zinc-100/90 dark:bg-zinc-950/80 p-1 shadow-inner min-w-0 overflow-x-auto">
            {WORKSPACE_TOOLS.map((t) => {
              const Icon = t.icon;
              const isActive = activeMode === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectMode(t.id)}
                  className={`flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs border border-zinc-200/80 dark:border-white/10 font-semibold'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200 hover:bg-zinc-200/60 dark:hover:bg-zinc-900/50 border border-transparent'
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-zinc-900 dark:text-zinc-100' : 'text-zinc-400 dark:text-zinc-500'}`} />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Studio Actions & Theme Switcher */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Pro Bundle High-Converting Trigger */}
            <button
              type="button"
              onClick={onOpenProModal}
              className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-500/15 via-orange-500/15 to-amber-500/15 border border-amber-500/40 hover:border-amber-500 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300 hover:text-amber-950 dark:hover:text-amber-100 transition-all cursor-pointer shadow-xs hover:scale-105"
              title="Unlock 500+ Executive Design Tokens &amp; Tailwind v4 Bundle"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-500 animate-pulse" />
              <span>Pro Bundle</span>
              <span className="hidden sm:inline-block rounded-full bg-amber-500 text-black font-bold text-[9px] px-1.5 py-0.2">500+</span>
            </button>

            {/* Architectural Guide / Docs Anchor */}
            <a
              href="#educational-guide"
              className="hidden 2xl:flex items-center gap-1.5 rounded-full border border-zinc-200/90 dark:border-white/10 bg-zinc-100/90 dark:bg-zinc-900/90 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white hover:bg-zinc-200/80 dark:hover:bg-zinc-800 transition-all cursor-pointer shadow-xs"
              title="Architectural Guide &amp; Color Science Documentation"
            >
              <BookOpen className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <span>Guide &amp; Docs</span>
            </a>

            {/* Light / Dark Mode Toggle Pill (Always clean & accessible) */}
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200/90 dark:border-white/10 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all cursor-pointer shadow-xs"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400 animate-in fade-in" />
              ) : (
                <Moon className="h-4 w-4 text-indigo-600 animate-in fade-in" />
              )}
            </button>

            {/* All Tools Directory Icon Link */}
            <a
              href="https://oathanrex.github.io/projects.html"
              target="_blank"
              rel="noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200/90 dark:border-white/10 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all cursor-pointer shadow-xs"
              title="All Oathan Rex Web Tools"
              aria-label="All Web Tools"
            >
              <ExternalLink className="h-4 w-4" />
            </a>

            {/* Global Primary Action: Copy CSS (Desktop) */}
            <button
              type="button"
              onClick={onCopyCss}
              className={`hidden xl:flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold shadow-xs transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                copied
                  ? 'bg-emerald-600 text-white'
                  : 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:bg-black dark:hover:bg-white'
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-white dark:text-zinc-950" />
                  <span>Copy CSS</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Floating Bottom Command Island */}
      <MobileBottomDock
        activeMode={activeMode}
        onOpenDrawer={() => setIsDrawerOpen(true)}
        onRandomize={onRandomize}
        onDownloadPng={onDownloadPng}
        onCopyCss={onCopyCss}
        copied={copied}
      />

      {/* Mobile Tool Drawer / Bottom Sheet */}
      <MobileToolDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        activeMode={activeMode}
        onSelectMode={onSelectMode}
      />
    </>
  );
}
