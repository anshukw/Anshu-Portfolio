// Runs after `vite build`: renders <App /> to HTML and writes it into dist/index.html, so search
// engines and link previews get the full page without running JavaScript. main.jsx then hydrates it.
// It also points every absolute URL (canonical, social tags, sitemap...) at the address being deployed.
import { readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));
const outDir = `${root}node_modules/.prerender`;
const page = `${root}dist/index.html`;
const EMPTY_ROOT = '<div id="root"></div>';

// The address written in the source files. On Vercel the project's own production domain replaces it,
// so renaming the domain there only needs a redeploy.
const SOURCE_URL = 'https://anshukw.vercel.app';
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = productionHost ? `https://${productionHost}` : SOURCE_URL;

await build({
  root,
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.jsx', outDir, emptyOutDir: true, copyPublicDir: false },
});

try {
  const { render } = await import(pathToFileURL(`${outDir}/entry-server.js`).href);
  const html = await readFile(page, 'utf8');
  if (!html.includes(EMPTY_ROOT)) throw new Error(`${EMPTY_ROOT} not found in dist/index.html`);

  // React puts image preloads in front of the markup. Only the portrait's is worth keeping, in <head>,
  // next to the heading font, which the browser would otherwise find only after the stylesheet.
  const rendered = render();
  const hints = rendered.match(/^(?:<link rel="preload"[^>]*>)*/)[0];
  const body = rendered.slice(hints.length);
  const portrait = hints.match(/<link[^>]*fetchPriority="high"[^>]*>/)?.[0] ?? '';
  const font = (await readdir(`${root}dist/assets`)).find((f) => /^CalSans.*\.woff2$/.test(f));
  if (!font) throw new Error('Cal Sans font not found in dist/assets');
  const preloads = `<link rel="preload" as="font" type="font/woff2" href="/assets/${font}" crossorigin />${portrait}`;

  await writeFile(
    page,
    html
      .replace('</head>', () => `  ${preloads}\n  </head>`)
      .replace(EMPTY_ROOT, () => `<div id="root">${body}</div>`),
  );

  for (const file of ['index.html', 'robots.txt', 'sitemap.xml', 'llms.txt']) {
    const path = `${root}dist/${file}`;
    const text = await readFile(path, 'utf8');
    if (!text.includes(SOURCE_URL)) throw new Error(`${SOURCE_URL} not found in dist/${file}`);
    await writeFile(path, text.replaceAll(SOURCE_URL, siteUrl));
  }
  console.log(`prerendered dist/index.html (${Math.round(body.length / 1024)} kB of markup) for ${siteUrl}`);
} finally {
  await rm(outDir, { recursive: true, force: true });
}
