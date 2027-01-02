/*
 * Post-build prerender step.
 *
 * `vite build` produces a single dist/index.html shell. This script copies that
 * shell into a folder per route with route-specific <head> metadata written in,
 * so link unfurlers (Twitter, LinkedIn, Slack, iMessage) and crawlers that do
 * not execute JavaScript still see the right title, description and preview
 * image. It also emits an RSS feed for the writing section and publishes the
 * analysis scripts the retail post offers for download. The SPA rewrite in
 * vercel.json continues to handle client-side navigation between these routes.
 *
 * Run automatically by `npm run build`; development uses the live dev server.
 */
import { copyFile, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { posts } from "../src/data/posts.js";
import {
  POST_META,
  PROJECT_META,
  RESUME_META,
  SITE_URL,
  WRITING_META,
  getProjectSchema,
} from "../src/data/route-meta.js";
import { writeSocialCard } from "./og-images.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");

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

/** Fills the shared index.html shell with one route's metadata. */
function renderPage(template, meta, url, image) {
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

  if (meta.schemaType) {
    const schema = getProjectSchema(meta, url, image);
    html = html.replace(
      "</head>",
      `<script id="route-schema" type="application/ld+json">${JSON.stringify(schema)}</script>\n</head>`
    );
  }

  return html;
}

async function writePage(parts, html) {
  const target = join(dist, ...parts);
  await mkdir(target, { recursive: true });
  await writeFile(join(target, "index.html"), html);
  console.log(`prerender: wrote ${parts.join("/")}/index.html`);
}

/*
 * The retail analysis in the writing section promises the reader can re-run it
 * and links to both scripts. They are copied from scripts/analysis/ — the path
 * the post quotes — rather than duplicated into public/, so the download can
 * never drift from the source that produced the published figures.
 */
const ANALYSIS_SCRIPTS = ["retail-trends.py", "monthly-revenue-chart.py"];

async function publishAnalysisScripts() {
  for (const name of ANALYSIS_SCRIPTS) {
    const target = join(dist, "analysis", name);
    await mkdir(dirname(target), { recursive: true });
    await copyFile(join(root, "scripts", "analysis", name), target);
    console.log(`prerender: published analysis/${name}`);
  }
}

function escapeXml(value) {
  const entities = { "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" };
  return value.replace(/[<>&'"]/g, (char) => entities[char]);
}

/** RSS 2.0 feed listing every writing post, newest first. */
function renderFeed() {
  const items = posts
    .map((post) => {
      const url = `${SITE_URL}/writing/${post.slug}`;
      const pubDate = new Date(`${post.date}T00:00:00Z`).toUTCString();

      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <description>${escapeXml(post.description)}</description>`,
        `      <pubDate>${pubDate}</pubDate>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Phillip Francis Chapita — Writing</title>
    <link>${SITE_URL}/writing</link>
    <description>${escapeXml(WRITING_META.description)}</description>
    <language>en</language>
    <atom:link href="${SITE_URL}/writing/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}

const template = await readFile(join(dist, "index.html"), "utf8");
const assets = await readdir(join(dist, "assets"));

for (const [slug, meta] of Object.entries(PROJECT_META)) {
  const url = `${SITE_URL}/projects/${slug}`;
  const html = renderPage(template, meta, url, assetUrl(assets, meta.image));
  await writePage(["projects", slug], html);
}

/*
 * The writing section gets generated title cards: without them every post and
 * the index share one preview image, so links to different articles unfurl
 * identically. Projects keep their own screenshots, which are already distinct.
 */
const writingImage = `${SITE_URL}${await writeSocialCard({
  slug: "writing",
  eyebrow: "Writing",
  title: WRITING_META.description,
})}`;

await writePage(
  ["writing"],
  renderPage(template, WRITING_META, `${SITE_URL}/writing`, writingImage)
);

for (const post of posts) {
  const meta = POST_META[post.slug];
  const url = `${SITE_URL}/writing/${post.slug}`;
  const image = `${SITE_URL}${await writeSocialCard({
    slug: post.slug,
    eyebrow: "Writing",
    title: post.title,
  })}`;
  await writePage(["writing", post.slug], renderPage(template, meta, url, image));
}

await writeFile(join(dist, "writing", "feed.xml"), renderFeed());
console.log("prerender: wrote writing/feed.xml");

await writePage(
  ["resume"],
  renderPage(template, RESUME_META, `${SITE_URL}/resume`, assetUrl(assets, RESUME_META.image))
);

await publishAnalysisScripts();
