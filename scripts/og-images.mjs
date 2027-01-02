/*
 * Build-time social card generator.
 *
 * Every page in the writing section used to share one preview image, so a link
 * to any post unfurled identically. This renders a title card per page instead:
 * a 1200x630 PNG that matches the site's light-mode palette, produced from the
 * same route data the pages are built from.
 *
 * The two self-hosted fonts are embedded into the SVG as base64 @font-face
 * rules, so the output does not depend on any system font being installed —
 * macOS and the Linux CI runner render identical cards. Colours are sRGB for
 * the same reason: librsvg does not understand the oklch() tokens in
 * src/index.css, and an unrecognised colour paints nothing.
 *
 * Run by scripts/prerender.mjs after `vite build`. sharp is a build-time
 * (devDependency) concern only; nothing here reaches the client bundle.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(root, "dist");
const fontsDir = join(root, "public", "fonts");

const WIDTH = 1200;
const HEIGHT = 630;
const PADDING = 80;

/* sRGB approximations of the light-mode oklch tokens in src/index.css. */
const COLOR = {
  background: "#fbfaf7",
  foreground: "#2c2925",
  highlight: "#3d6857",
  faint: "#6a665d",
};

let fontsPromise;
function loadFonts() {
  fontsPromise ??= (async () => ({
    newsreader: (
      await readFile(join(fontsDir, "Newsreader-Variable.woff2"))
    ).toString("base64"),
    inter: (await readFile(join(fontsDir, "Inter-Variable.woff2"))).toString(
      "base64"
    ),
  }))();
  return fontsPromise;
}

function escapeXml(value) {
  const entities = {
    "<": "&lt;",
    ">": "&gt;",
    "&": "&amp;",
    "'": "&apos;",
    '"': "&quot;",
  };
  return String(value).replace(/[<>&'"]/g, (char) => entities[char]);
}

/*
 * Greedy wrap on an estimated average glyph advance. We cannot measure real
 * text metrics through librsvg, and the estimate only has to be good enough to
 * keep lines inside the card; `fitTitle` re-checks the line count.
 */
function wrapText(text, fontSize, maxWidth, factor = 0.5) {
  const maxChars = Math.max(8, Math.floor(maxWidth / (fontSize * factor)));
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = "";

  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (candidate.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);

  return lines;
}

/** Largest size from a fixed ladder that fits the title in at most maxLines. */
function fitTitle(title, maxWidth, maxLines = 3) {
  const ladder = [78, 70, 62, 54, 46];

  for (const size of ladder) {
    const lines = wrapText(title, size, maxWidth);
    if (lines.length <= maxLines) return { size, lines };
  }

  const size = ladder[ladder.length - 1];
  return { size, lines: wrapText(title, size, maxWidth) };
}

function renderSvg(eyebrow, title, fonts) {
  const maxWidth = WIDTH - PADDING * 2;
  const { size, lines } = fitTitle(title, maxWidth);
  const lineHeight = Math.round(size * 1.1);

  const titleTop = 258;
  const titleMarkup = lines
    .map(
      (line, index) =>
        `<text x="${PADDING}" y="${titleTop + index * lineHeight}" class="title" font-size="${size}">${escapeXml(line)}</text>`
    )
    .join("\n  ");

  const titleBottom = titleTop + (lines.length - 1) * lineHeight;
  const ruleY = titleBottom + 56;
  const footerTop = ruleY + 92;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <style>
      @font-face { font-family: "Newsreader"; src: url(data:font/woff2;base64,${fonts.newsreader}) format("woff2"); }
      @font-face { font-family: "Inter"; src: url(data:font/woff2;base64,${fonts.inter}) format("woff2"); }
      .eyebrow  { font-family: "Inter", sans-serif; font-weight: 500; fill: ${COLOR.highlight}; }
      .title    { font-family: "Newsreader", serif; font-weight: 500; fill: ${COLOR.foreground}; }
      .footer   { font-family: "Inter", sans-serif; font-weight: 500; fill: ${COLOR.faint}; }
    </style>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="${COLOR.background}"/>
  <text x="${PADDING}" y="132" class="eyebrow" font-size="26" letter-spacing="3">${escapeXml(eyebrow.toUpperCase())}</text>
  ${titleMarkup}
  <rect x="${PADDING}" y="${ruleY}" width="120" height="4" fill="${COLOR.highlight}"/>
  <text x="${PADDING}" y="${footerTop}" class="footer" font-size="30">Phillip Francis Chapita</text>
  <text x="${PADDING}" y="${footerTop + 44}" class="footer" font-size="26">phillipchapita.com</text>
</svg>`;
}

/**
 * Renders one card to dist/og/<slug>.png and returns its public path.
 */
export async function writeSocialCard({ slug, eyebrow, title }) {
  const fonts = await loadFonts();
  const svg = renderSvg(eyebrow, title, fonts);

  const targetDir = join(distDir, "og");
  await mkdir(targetDir, { recursive: true });
  await writeFile(join(targetDir, `${slug}.png`), await sharp(Buffer.from(svg)).png().toBuffer());

  return `/og/${slug}.png`;
}
