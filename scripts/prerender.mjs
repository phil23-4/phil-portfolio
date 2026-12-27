/*
 * Post-build prerender step.
 *
 * `vite build` produces a single dist/index.html shell. This script copies that
 * shell into a folder per project route with route-specific <head> metadata
 * written in, so link unfurlers (Twitter, LinkedIn, Slack, iMessage) and
 * crawlers that do not execute JavaScript still see the right title,
 * description and preview image. The SPA rewrite in vercel.json continues to
 * handle client-side navigation between these routes.
 *
 * Run automatically by `npm run build`; development uses the live dev server.
 */
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  PROJECT_META,
  SITE_URL,
  getProjectSchema,
} from "../src/data/route-meta.js";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");

/** Replaces the value of an attribute on the first tag containing `marker`. */
function setAttribute(html, marker, attribute, value) {
  const escaped = marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`(${escaped}[^>]*?)${attribute}="[^"]*"`);

  if (!pattern.test(html)) {
    throw new Error(`prerender: could not find ${marker} in dist/index.html`);
  }

  return html.replace(pattern, `$1${attribute}="${value}"`);
}

/** Resolves a hashed bundle asset, e.g. "vision" -> /assets/vision-a1b2c3.webp */
function assetUrl(files, name) {
  const match = files.find(
    (file) => file.startsWith(`${name}-`) && file.endsWith(".webp")
  );

  return match ? `${SITE_URL}/assets/${match}` : `${SITE_URL}/preview.webp`;
}

const template = await readFile(join(dist, "index.html"), "utf8");
const assets = await readdir(join(dist, "assets"));

for (const [slug, meta] of Object.entries(PROJECT_META)) {
  const url = `${SITE_URL}/projects/${slug}`;
  const image = assetUrl(assets, meta.image);

  let html = template.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${meta.title}</title>`
  );

  html = setAttribute(html, '<meta name="title"', "content", meta.title);
  html = setAttribute(html, '<meta name="description"', "content", meta.description);
  html = setAttribute(html, '<meta property="og:type"', "content", "article");
  html = setAttribute(html, '<meta property="og:url"', "content", url);
  html = setAttribute(html, '<meta property="og:title"', "content", meta.title);
  html = setAttribute(html, '<meta property="og:description"', "content", meta.description);
  html = setAttribute(html, '<meta property="og:image"', "content", image);
  html = setAttribute(
    html,
    '<meta property="og:image:width"',
    "content",
    meta.imageWidth
  );
  html = setAttribute(
    html,
    '<meta property="og:image:height"',
    "content",
    meta.imageHeight
  );
  html = setAttribute(html, '<meta name="twitter:title"', "content", meta.title);
  html = setAttribute(html, '<meta name="twitter:description"', "content", meta.description);
  html = setAttribute(html, '<meta name="twitter:image"', "content", image);
  html = setAttribute(html, '<link rel="canonical"', "href", url);
  const schema = getProjectSchema(meta, url, image);
  html = html.replace(
    "</head>",
    `<script id="route-schema" type="application/ld+json">${JSON.stringify(schema)}</script>\n</head>`
  );

  const target = join(dist, "projects", slug);
  await mkdir(target, { recursive: true });
  await writeFile(join(target, "index.html"), html);
  console.log(`prerender: wrote projects/${slug}/index.html`);
}
