import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { build as viteBuild } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = __dirname;
const distDir = path.join(rootDir, 'dist');
const templateHtmlDist = path.join(distDir, 'template.html');
const SITE_ORIGIN = 'https://oathanrex.github.io/css-studio-pro';

function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildRouteHtml(baseHtml, route, ssrMarkup) {
  const canonical = route.slug ? `${SITE_ORIGIN}/${route.slug}/` : `${SITE_ORIGIN}/`;
  const depthPrefix = route.depth === 0 ? './' : route.depth === 1 ? '../' : '../../';
  const escTitle = escapeHtmlAttr(route.title);
  const escDesc = escapeHtmlAttr(route.description);

  let html = baseHtml;

  // Adjust relative asset links built with base: './' for nested routes
  if (depthPrefix !== './') {
    html = html.replace(/(["'])\.\/assets\//g, `$1${depthPrefix}assets/`);
  }

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escTitle}</title>`);
  html = html.replace(
    /<meta\s+name="title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="title" content="${escTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escDesc}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${canonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${canonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:url" content="${canonical}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escDesc}" />`
  );

  // Inject route-specific WebApplication metadata while keeping existing JSON-LD intact
  html = html.replace(
    /"name": "CSS Studio Pro",\s*"url": "https:\/\/oathanrex\.github\.io\/css-studio-pro\/"/,
    `"name": ${JSON.stringify(route.appName)},\n          "url": ${JSON.stringify(canonical)}`
  );

  // Inject pre-rendered React DOM inside #root
  html = html.replace('<div id="root"></div>', `<div id="root">${ssrMarkup}</div>`);
  return html;
}

async function run() {
  if (!fs.existsSync(templateHtmlDist)) {
    throw new Error(`Missing built template at ${templateHtmlDist}`);
  }
  const baseHtml = fs.readFileSync(templateHtmlDist, 'utf8');

  // 1. Bundle SSR renderer cleanly via installed Vite SSR build
  const ssrDir = path.join(rootDir, 'dist-ssr');
  await viteBuild({
    root: rootDir,
    logLevel: 'silent',
    build: {
      ssr: path.join(rootDir, 'src', 'entry-server.tsx'),
      outDir: ssrDir,
      emptyOutDir: true,
    },
  });

  const ssrOut = path.join(ssrDir, 'entry-server.js');
  const modPath = fs.existsSync(ssrOut) ? ssrOut : path.join(ssrDir, 'entry-server.mjs');
  const { ALL_STATIC_ROUTES, renderRouteMarkup } = await import(pathToFileURL(modPath).href);

  // 2. Render every tool route and pSEO preset route
  const sitemapEntries = [];
  for (const route of ALL_STATIC_ROUTES) {
    const markup = renderRouteMarkup(route.routePath);
    const fullHtml = buildRouteHtml(baseHtml, route, markup);
    const outDir = route.slug ? path.join(distDir, ...route.slug.split('/')) : distDir;
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), fullHtml, 'utf8');

    const loc = route.slug ? `${SITE_ORIGIN}/${route.slug}/` : `${SITE_ORIGIN}/`;
    const priority = route.depth === 0 ? '1.0' : route.depth === 1 ? '0.9' : '0.8';
    sitemapEntries.push({ loc, priority, changefreq: route.depth === 2 ? 'monthly' : 'weekly' });

    if (route.slug === '') {
      fs.writeFileSync(path.join(rootDir, 'index.html'), fullHtml, 'utf8');
      fs.writeFileSync(path.join(rootDir, '404.html'), fullHtml, 'utf8');
      fs.writeFileSync(path.join(distDir, '404.html'), fullHtml, 'utf8');
    }
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`✓ Pre-rendered ${ALL_STATIC_ROUTES.length} static routes with React 19 SSG`);

  // 3. Write full expanded sitemap.xml across public, root, and dist
  const today = '2026-12-02';
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries
    .map(
      (e) =>
        `  <url>\n    <loc>${e.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`
    )
    .join('\n')}\n</urlset>\n`;

  fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(rootDir, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  console.log(`✓ Generated sitemap.xml (${sitemapEntries.length} URLs)`);

  // 4. Sync assets from dist/assets to root/assets
  const distAssets = path.join(distDir, 'assets');
  const rootAssets = path.join(rootDir, 'assets');
  if (fs.existsSync(distAssets)) {
    if (fs.existsSync(rootAssets)) {
      fs.rmSync(rootAssets, { recursive: true, force: true });
    }
    fs.cpSync(distAssets, rootAssets, { recursive: true });
    console.log('✓ Synced assets directory');
  }

  // 5. Ensure SEO and meta files exist in root and dist
  const staticFiles = ['favicon.svg', 'robots.txt', 'og-image.png'];
  for (const file of staticFiles) {
    const pubPath = path.join(rootDir, 'public', file);
    if (fs.existsSync(pubPath)) {
      fs.copyFileSync(pubPath, path.join(rootDir, file));
      fs.copyFileSync(pubPath, path.join(distDir, file));
    }
  }

  fs.writeFileSync(path.join(rootDir, '.nojekyll'), '');
  fs.writeFileSync(path.join(distDir, '.nojekyll'), '');
  console.log('✓ Verified .nojekyll');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
