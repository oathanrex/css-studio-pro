import { TRENDING_PALETTES } from './engine/trendingPalettes';
import type { PalettePreset, ToolMode } from './types';

export const SITE_ORIGIN = 'https://oathanrex.github.io/css-studio-pro';

export interface ToolRouteMeta {
  mode: ToolMode;
  slug: string; // '' for root, or 'glassmorphism-generator'
  depth: 0 | 1;
  title: string;
  description: string;
  h1: string;
  subhead: string;
  navLabel: string;
}

export interface PresetRouteMeta {
  preset: PalettePreset;
  slug: string; // 'gradients/liquid-titanium-090a0f-94a3b8'
  depth: 2;
  title: string;
  description: string;
  h1: string;
}

export const TOOL_ROUTES: ToolRouteMeta[] = [
  {
    mode: 'gradient',
    slug: '',
    depth: 0,
    title: 'CSS Studio Pro — OKLCH Multi-Stop Gradients & Visual CSS Workstation',
    description:
      'Architectural visual CSS workstation. Build multi-stop OKLCH linear, radial, and conic gradients, glassmorphism, neumorphism, box shadows, and WCAG checks locally in your browser.',
    h1: 'OKLCH Multi-Stop Gradient & Visual CSS Workstation',
    subhead: '100% browser-native CSS workstation · Export CSS, Tailwind v4, SVG & Flutter',
    navLabel: 'OKLCH Gradients Studio',
  },
  {
    mode: 'glassmorphism',
    slug: 'glassmorphism-generator',
    depth: 1,
    title: 'Glassmorphism CSS Generator — Frosted Glass Backdrop-Filter Studio',
    description:
      'Design hardware-accelerated CSS glassmorphism cards with live backdrop-filter blur, surface opacity, frosted border hairlines, and 60fps compositor isolation.',
    h1: 'Glassmorphism CSS Generator & Frosted Glass Studio',
    subhead: 'Backdrop-filter blur, translucent surface optics & instant CSS / Tailwind v4 code',
    navLabel: 'Glassmorphism Generator',
  },
  {
    mode: 'neumorphism',
    slug: 'neumorphism-generator',
    depth: 1,
    title: 'Neumorphism CSS Generator — Soft UI Tactile Dual-Shadow Builder',
    description:
      'Generate convex, concave, flat, and pressed neumorphic soft UI components with calibrated light/dark shadow distance, surface radius, and instant CSS export.',
    h1: 'Neumorphism CSS Generator & Soft UI Studio',
    subhead: 'Dual-light elevation physics, shape presets & clean CSS box-shadow output',
    navLabel: 'Neumorphism Generator',
  },
  {
    mode: 'shadow',
    slug: 'box-shadow-generator',
    depth: 1,
    title: 'Multi-Layer CSS Box Shadow Generator — Ambient & Penumbra Elevation',
    description:
      'Stack multiple natural umbra and penumbra CSS box-shadow layers visually. Fine-tune X/Y offsets, blur, spread, and inset highlights with instant CSS output.',
    h1: 'Multi-Layer CSS Box Shadow Generator',
    subhead: 'Layered ambient umbra & penumbra shadow stacking with zero server uploads',
    navLabel: 'Box Shadow Generator',
  },
  {
    mode: 'button',
    slug: 'css-button-generator',
    depth: 1,
    title: 'CSS Button Generator — Tactile Hover Shine, Lift & Glow CTA Styles',
    description:
      'Build accessible gradient CTA buttons with live padding, radius, font sizing, and hardware-accelerated hover shine, lift, scale, and glow states.',
    h1: 'CSS Button & CTA Hover Generator',
    subhead: 'Production button states with clean gradient fills & hover transition CSS',
    navLabel: 'CSS Button Generator',
  },
  {
    mode: 'text',
    slug: 'css-text-gradient-generator',
    depth: 1,
    title: 'CSS Text Gradient Generator — Gradient Typography & Drop Shadows',
    description:
      'Create multi-stop CSS background-clip text gradients with angle controls, weight tuning, and crisp drop-shadow contrast filters ready for production headers.',
    h1: 'CSS Text Gradient & Typography Generator',
    subhead: 'Hardware-clipped background gradient text with live typography sizing',
    navLabel: 'CSS Text Gradient',
  },
  {
    mode: 'color-wheel',
    slug: 'css-color-wheel',
    depth: 1,
    title: 'CSS Color Wheel Generator — 10 Algorithmic Color Harmony Rules',
    description:
      'Interactive CSS color wheel supporting 10 harmony geometry rules (Complementary, Triadic, Analogous, Tetradic, Split-Complementary, OKLCH Hue-Step) directly in browser.',
    h1: 'CSS Color Wheel & 10-Rule Harmony Studio',
    subhead: 'Geometric color harmony calculator with one-click gradient & contrast handoff',
    navLabel: 'CSS Color Wheel',
  },
  {
    mode: 'accessibility',
    slug: 'wcag-contrast-checker',
    depth: 1,
    title: 'WCAG 2.1 Contrast Checker & Color Blindness Simulator',
    description:
      'Audit foreground and background color contrast against WCAG 2.1 AA/AAA levels with APCA metrics, auto-fix ratio suggestions, and live 3x3 color blindness matrices.',
    h1: 'WCAG 2.1 Contrast Checker & Vision Simulator',
    subhead: 'AA/AAA relative luminance audit plus Protanopia, Deuteranopia & Tritanopia checks',
    navLabel: 'WCAG Contrast Checker',
  },
  {
    mode: 'image-extract',
    slug: 'image-palette-extractor',
    depth: 1,
    title: 'Image Gradient Extractor — Sample Photos to CSS Gradients Locally',
    description:
      'Sample image tones on a local HTML5 Canvas to build multi-stop CSS gradients and inspect contrast without uploading photos anywhere.',
    h1: 'Client-Side Image Gradient Extractor',
    subhead: 'Zero-upload canvas sampling mapped directly to editable CSS gradient stops',
    navLabel: 'Image Gradient Extractor',
  },
  {
    mode: 'palettes',
    slug: 'gradient-presets',
    depth: 1,
    title: '18 Curated CSS Gradient Presets — Tailwind v4 & CSS Code Library',
    description:
      'Browse 18 architectural CSS gradient presets across Titanium, Metals, Aurora, Tokyo Twilight, Deep Space, and Editorial Minimal families with one-click CSS & Tailwind export.',
    h1: '18 Curated Architectural Gradient Presets',
    subhead: 'Instant CSS, Tailwind v4, Design Tokens JSON & editable stop presets',
    navLabel: 'Gradient Presets Library',
  },
];

export function slugifyPresetName(preset: PalettePreset): string {
  const base = preset.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const firstHex = (preset.stops[0]?.color || '#090a0f').replace('#', '').toLowerCase();
  const lastHex = (preset.stops[preset.stops.length - 1]?.color || '#94a3b8').replace('#', '').toLowerCase();
  return `${base}-${firstHex}-${lastHex}`;
}

export const PRESET_ROUTES: PresetRouteMeta[] = TRENDING_PALETTES.map((preset) => {
  const fileSlug = slugifyPresetName(preset);
  const hexList = preset.stops.map((s) => s.color.toUpperCase()).join(', ');
  return {
    preset,
    slug: `gradients/${fileSlug}`,
    depth: 2,
    title: `${preset.name} CSS Gradient (${hexList}) — Tailwind & CSS Code`,
    description: `Copy ${preset.name} multi-stop CSS gradient (${hexList} at ${preset.angle}deg) with OKLCH interpolation, Tailwind v4 utilities, SVG vector, and editable stops.`,
    h1: `${preset.name} CSS Gradient & Color Stops`,
  };
});

export const TOOL_ROUTE_BY_MODE: Record<ToolMode, ToolRouteMeta> = TOOL_ROUTES.reduce(
  (acc, item) => {
    acc[item.mode] = item;
    return acc;
  },
  {} as Record<ToolMode, ToolRouteMeta>
);

export interface ParsedRoute {
  mode: ToolMode;
  slug: string;
  depth: 0 | 1 | 2;
  meta: ToolRouteMeta;
  presetMeta?: PresetRouteMeta;
}

export function normalizeAppSubpath(pathname: string): string {
  let clean = (pathname || '/').split('?')[0].split('#')[0];
  clean = clean.replace(/\/index\.html$/i, '/');
  // Support deployments under /css-studio-pro/... or root /...
  clean = clean.replace(/^\/?css-studio-pro\/?/i, '');
  clean = clean.replace(/^\/+|\/+$/g, '');
  return clean;
}

export function parseRoutePath(pathname: string): ParsedRoute {
  const subpath = normalizeAppSubpath(pathname);
  const presetMatch = PRESET_ROUTES.find((p) => p.slug === subpath);
  if (presetMatch) {
    return {
      mode: 'gradient',
      slug: presetMatch.slug,
      depth: 2,
      meta: {
        ...TOOL_ROUTE_BY_MODE.gradient,
        slug: presetMatch.slug,
        depth: 1, // keep interface compatible while ParsedRoute.depth holds exact depth 2
        title: presetMatch.title,
        description: presetMatch.description,
        h1: presetMatch.h1,
        subhead: `${presetMatch.preset.stops.map((s) => s.color.toUpperCase()).join(' · ')} · ${presetMatch.preset.angle}° OKLCH Gradient`,
      },
      presetMeta: presetMatch,
    };
  }

  const toolMatch = TOOL_ROUTES.find((t) => t.slug === subpath);
  if (toolMatch) {
    return {
      mode: toolMatch.mode,
      slug: toolMatch.slug,
      depth: toolMatch.depth,
      meta: toolMatch,
    };
  }

  return {
    mode: 'gradient',
    slug: '',
    depth: 0,
    meta: TOOL_ROUTE_BY_MODE.gradient,
  };
}

export function buildRelativeHref(targetSlug: string, currentDepth: 0 | 1 | 2): string {
  const prefix = currentDepth === 0 ? './' : currentDepth === 1 ? '../' : '../../';
  return targetSlug ? `${prefix}${targetSlug}/` : prefix;
}

export function canonicalUrlForSlug(slug: string): string {
  return slug ? `${SITE_ORIGIN}/${slug}/` : `${SITE_ORIGIN}/`;
}
