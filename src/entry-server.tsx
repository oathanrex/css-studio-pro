import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';
import { PRESET_ROUTES, TOOL_ROUTES } from './routes';

export const ALL_STATIC_ROUTES = [
  ...TOOL_ROUTES.map((r) => ({
    slug: r.slug,
    depth: r.depth as 0 | 1 | 2,
    title: r.title,
    description: r.description,
    h1: r.h1,
    routePath: r.slug ? `/${r.slug}/` : '/',
    appName: r.navLabel,
  })),
  ...PRESET_ROUTES.map((p) => ({
    slug: p.slug,
    depth: p.depth as 0 | 1 | 2,
    title: p.title,
    description: p.description,
    h1: p.h1,
    routePath: `/${p.slug}/`,
    appName: `${p.preset.name} CSS Gradient`,
  })),
];

export function renderRouteMarkup(routePath: string): string {
  return renderToString(
    <React.StrictMode>
      <ThemeProvider>
        <App initialPath={routePath} />
      </ThemeProvider>
    </React.StrictMode>
  );
}
