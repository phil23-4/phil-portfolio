/*
 * Writing section content.
 *
 * Deliberately free of bundled-asset imports: scripts/prerender.mjs imports this
 * module from plain Node to build the static write-up pages and the RSS feed, so
 * it must not pull in .webp/.svg files or CSS.
 *
 * Body blocks are intentionally a small, closed set so the renderer in
 * src/components/post-page.jsx stays simple:
 *   { type: "p",    text }
 *   { type: "h2",   text }
 *   { type: "ul",   items: [] }
 *   { type: "code", snippet: <entry from src/data/snippets.js> }
 *
 * The .js extension below is required: scripts/prerender.mjs loads this module
 * from plain Node, whose ESM resolver does not infer extensions.
 */
import { retrySnippet, schemasSnippet } from "./snippets.js";

export const posts = [
  {
    slug: "what-a-lighthouse-audit-surfaced",
    title:
      "What auditing my own projects with Lighthouse actually surfaced",
    description:
      "I ran Lighthouse against my two deployed projects and published the scores. Here is what the numbers said, and what I would do differently.",
    date: "2027-01-02",
    tags: ["Performance", "Accessibility", "SEO"],
    body: [
      {
        type: "p",
        text: "It is easy to describe a project as fast and accessible. It is harder to publish a number that could contradict you. This week I ran Lighthouse against the two projects I currently have deployed, and the results now sit on the homepage next to the work itself.",
      },
      { type: "h2", text: "The results" },
      {
        type: "p",
        text: "ZivaZim, the full-stack tourism platform, scored 92 for performance, 97 for accessibility and 100 for SEO under mobile emulation. Its largest contentful paint was 2.4 seconds and it recorded no cumulative layout shift at all. Gamblers Hotline Zimbabwe, a React and TypeScript prototype, scored 92, 79 and 91 under the same conditions, with a total blocking time of only 30 milliseconds.",
      },
      {
        type: "p",
        text: "Neither set is perfect, and the eighteen-point accessibility gap between the two is the interesting part.",
      },
      { type: "h2", text: "Accessibility is where the last ten percent lives" },
      {
        type: "p",
        text: "Both projects were built with accessibility in mind, and they still landed twenty points apart. That gap is a useful reminder that accessibility is not a switch you flip. The score rewards a long tail of detail: every control having an accessible name, focus order matching visual order, contrast sitting comfortably above the threshold rather than a hair under it, and headings that describe structure instead of just styling text.",
      },
      {
        type: "ul",
        items: [
          "Label every control, including the icon-only ones such as theme and menu toggles.",
          "Check contrast on the states you forget: hover, disabled and placeholder text.",
          "Keep focus order in step with visual order, or keyboard users walk a different page.",
          "Put the skip link and any emergency exit first so they are the quickest things to reach.",
        ],
      },
      { type: "h2", text: "Performance is mostly about what you do not ship" },
      {
        type: "p",
        text: "The performance score rewards restraint more than cleverness. The changes worth reaching for first are usually subtractive: ship only the font weights the design actually uses, self-host them so the first paint does not wait on a third party, give every image real width and height so the browser can reserve the space before it loads, and load interactive widgets only when a visitor reaches for them.",
      },
      {
        type: "ul",
        items: [
          "Self-host the fonts you use, and only the weights you use.",
          "Set width and height on every image so the layout never jumps.",
          "Defer anything that is not needed for the first screen.",
          "Measure on the device your visitors actually hold, not on your laptop.",
        ],
      },
      { type: "h2", text: "Publishing the number changes the work" },
      {
        type: "p",
        text: "Putting a score next to a project makes the vague parts concrete. \"Built with accessibility in mind\" is a sentence anyone can write. \"97 for accessibility on the deployed build\" is a claim a reader can check, and that is exactly what makes it worth reading.",
      },
    ],
  },
  {
    slug: "normalize-before-you-validate",
    title: "Normalize before you validate",
    description:
      "The most useful rule from my financial filing pipeline: reshape every source into one schema before a validator ever sees it.",
    date: "2026-12-20",
    tags: ["Python", "Data engineering", "Pydantic"],
    body: [
      {
        type: "p",
        text: "The Financial Pipeline Extractor ingests financial filings in PDF, HTML and Inline XBRL form and persists them into SurrealDB. It is 2,590 lines of Python across 29 modules with 5 test files, but the rule that mattered most is a single sentence: normalize first, then validate.",
      },
      { type: "h2", text: "Every source lies in a different way" },
      {
        type: "p",
        text: "A modern filing might arrive as a PDF with a clean text layer, as a scanned image PDF with no text layer at all, as a static HTML table, or as Inline XBRL tagged with its own vocabulary. Extraction logic that works beautifully on one shape quietly returns empty strings on another, and an empty string is the worst kind of failure because the record still looks successfully processed.",
      },
      {
        type: "p",
        text: "If validation runs first, you end up writing validators that special-case formats, and the validator slowly becomes the place where parsing lives. That is the wrong shape for both jobs.",
      },
      { type: "h2", text: "Normalize, then validate" },
      {
        type: "p",
        text: "Instead the parser layer detects the source shape, dispatches to the right extractor, and maps the result into one dictionary shape. Only then does Pydantic see it, so the schema describes the filing rather than the file format it happened to arrive in.",
      },
      { type: "code", snippet: schemasSnippet },
      {
        type: "p",
        text: "Notice that the validator is about meaning, not extraction. It takes a date that might be a datetime object or a bare ISO day and produces one canonical timestamp. Anything that is not the schema's business never reaches it.",
      },
      { type: "h2", text: "Retries are part of the same problem" },
      {
        type: "p",
        text: "Long ingestion runs hit rate limits, dropped connections and transient database errors. Without care, a failed write mid-batch leaves half-loaded records and stale rows behind it, and the next run makes the mess worse rather than better. Treating retries and cleanup as part of the pipeline, rather than as something to add later, is what makes a re-run converge on the same clean state.",
      },
      { type: "code", snippet: retrySnippet },
      { type: "h2", text: "What I would keep" },
      {
        type: "ul",
        items: [
          "One schema, many sources. Downstream code should never branch on the original file format.",
          "Validation at the boundary, not sprinkled through the parsers.",
          "Idempotent writes, so running the pipeline twice is a boring operation.",
        ],
      },
      {
        type: "p",
        text: "The pipeline is open source, and the case study walks through the architecture and the decisions behind it.",
      },
    ],
  },
  {
    slug: "safety-is-a-product-requirement",
    title: "Safety is a product requirement, not polish",
    description:
      "Building a support platform for problem gambling taught me that anonymity and accessibility are features you design first, not details you add at the end.",
    date: "2026-12-12",
    tags: ["React", "TypeScript", "Accessibility", "Product"],
    body: [
      {
        type: "p",
        text: "Gamblers Hotline Zimbabwe is a working prototype I built for Cedric Ndoro: a confidential, accessible support platform for people affected by problem gambling. Before it was a React and TypeScript application, it was a set of decisions about who the visitor is at the moment they arrive.",
      },
      { type: "h2", text: "Anonymity is a feature, not a settings page" },
      {
        type: "p",
        text: "Someone worried about their gambling will not create an account to read a page. Any sign-up form, any identifying field, any step that asks them to explain themselves before they can see anything useful loses exactly the people the service exists for. So the public experience has no accounts and no identifying fields. A visitor can read, self-assess and find help without leaving a trace.",
      },
      { type: "h2", text: "Design the exit before the entrance" },
      {
        type: "p",
        text: "An emergency exit that is reachable from every view is not a nice touch, it is the first control to design. In a crisis moment, dense navigation, small touch targets and keyboard traps turn a supportive tool into one more obstacle. That is why accessibility here is a product requirement rather than a final pass: keyboard-friendly navigation, responsive layouts, readable type and an exit that is always one action away.",
      },
      { type: "h2", text: "A prototype should say what it is" },
      {
        type: "p",
        text: "The content-management interface is backed by LocalStorage and JSON import/export, which is honest for a lightweight prototype and wrong for a durable multi-user service. Saying that out loud matters more than it sounds. Marking the project as pending approval and funding, and separating the working UX from a production launch, keeps a demonstration from being mistaken for a service.",
      },
      { type: "h2", text: "What carried over into everything else" },
      {
        type: "ul",
        items: [
          "Skip links and focus order are not optional extras.",
          "Keep the user's exit one action away, whatever page they are on.",
          "State plainly what is finished and what is not, especially in a prototype.",
        ],
      },
      {
        type: "p",
        text: "It is the project I point to when someone asks whether accessibility and safety change what you build. In this case they changed nearly everything about it.",
      },
    ],
  },
];

export function getPost(slug) {
  return posts.find((post) => post.slug === slug);
}

export function getPostNavigation(slug) {
  const index = posts.findIndex((post) => post.slug === slug);

  return {
    previous: index > 0 ? posts[index - 1] : null,
    next: index >= 0 && index < posts.length - 1 ? posts[index + 1] : null,
  };
}

function blockText(block) {
  if (block.type === "ul") return block.items.join(" ");
  if (block.type === "code") return block.snippet.code;
  return block.text;
}

/** Rough reading time in whole minutes, at 200 words per minute. */
export function readingMinutes(post) {
  const words = post.body
    .map(blockText)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.round(words / 200));
}

export function formatPostDate(date) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
