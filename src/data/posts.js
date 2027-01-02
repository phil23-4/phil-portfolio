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
 *   { type: "figure", src, alt, width, height, caption }
 *   { type: "file",   href, name, note }
 *
 * The .js extension below is required: scripts/prerender.mjs loads this module
 * from plain Node, whose ESM resolver does not infer extensions.
 */
import {
  openuiSnippet,
  retailSnippet,
  retrySnippet,
  schemasSnippet,
} from "./snippets.js";

export const posts = [
  {
    slug: "rebuilding-a-retail-demand-analysis",
    title: "Rebuilding a retail demand analysis on data you can check",
    description:
      "The consumer-trends and demand-forecasting work from my résumé, rerun on an open dataset. The script is in the repository, so every figure below can be rechecked.",
    date: "2027-01-02",
    tags: ["Python", "pandas", "Retail", "Forecasting"],
    body: [
      {
        type: "p",
        text: "Two years of my résumé say I analysed historical sales data to find consumer trends, built forecasting models in Python, and improved inventory management by 15%. Those are the kind of lines a reader either takes on trust or skips. So this is the honest version: take the same work, rerun it on a public dataset, and leave the script in the repository so every number below can be checked.",
      },
      {
        type: "p",
        text: "The dataset is the UCI Machine Learning Repository's Online Retail set: every invoice line from a UK online giftware retailer between 1 December 2010 and 9 December 2011. 541,909 rows, eight columns. It is not the retailer I worked for, but it is the closest public stand-in for the work behind that résumé line, and unlike the original it is one command away from being re-run.",
      },
      {
        type: "p",
        text: "The script behind those numbers is scripts/analysis/retail-trends.py. It downloads the dataset on first run, prints the whole summary as JSON, and is available to download at the end of this post.",
      },
      { type: "h2", text: "Clean the data before you count anything" },
      {
        type: "p",
        text: "The raw file is 541,909 rows. Keeping only genuine sales lines leaves 530,104, which means 11,805 rows were something else. Most of them — 9,288 — are cancellations: invoices whose number starts with C and which carry negative quantities. The rest have a zero or negative price, which is how the retailer records a correction or a free line. None of it is demand, and all of it would inflate a category total.",
      },
      {
        type: "p",
        text: "One more thing to know before you group by customer: 132,220 of the rows you keep have no customer ID at all, because they are till sales. That is about a quarter of the sales lines with nobody attached to them. Dropping them throws away a quarter of the business; keeping them means every per-customer figure you compute is quietly a figure about the identified customers only. Both are defensible, as long as you decide which one you meant.",
      },
      { type: "h2", text: "What the year actually looks like" },
      {
        type: "p",
        text: "£10.67 million of revenue across 19,960 invoices, spread over 3,922 products, 4,338 identified customers and 38 countries. The average order is £534.40 and carries 26.56 lines.",
      },
      {
        type: "figure",
        src: "/analysis/retail-monthly-revenue.svg",
        alt: "Bar chart of monthly revenue from December 2010 to December 2011, showing a February trough and a steep September-to-November rise.",
        width: 1200,
        height: 560,
        caption:
          "Monthly revenue, December 2010 to December 2011. The final bar is nine days of data, not a collapse — the source file ends on 9 December 2011.",
      },
      {
        type: "p",
        text: "The shape is the finding. February is the trough at £523,631.89. Then the autumn run: £1,058,590.17 in September, £1,154,979.30 in October, £1,509,496.33 in November. By November the retailer is taking nearly three times its February number. The average month across the twelve complete months is £835,658, a figure that describes almost none of them.",
      },
      { type: "h2", text: "The 80/20 is real, and it is sharper than that" },
      {
        type: "p",
        text: "Rank the 3,922 products by revenue and the concentration stops being a truism. The top 222 — 5.7% of the catalogue — carry half the revenue. 804 of them, 20.5%, carry 80%. You need 1,787, 45.6%, to reach 95%, which means the other 2,135 products share the last five percent between them.",
      },
      { type: "code", snippet: retailSnippet },
      {
        type: "p",
        text: "This is the number that becomes an inventory decision. Nobody can give attention to 3,922 SKUs; almost anyone can give it to eight hundred. Reorder points, service-level targets and demand models earn their keep on the A and B items, and the long tail is better served by a dumb rule: hold little, restock to order, do not let it occupy shelf that the fast movers want.",
      },
      {
        type: "p",
        text: "The ranking also punishes anyone who skips the description column. The single largest revenue line in the whole file, at £206,248.77, is DOTCOM POSTAGE. The most valuable \"product\" in the catalogue is postage.",
      },
      { type: "h2", text: "Saturday does not exist" },
      {
        type: "p",
        text: "Split revenue by weekday and Saturday comes back at exactly zero. Not low — zero, across all 53 weeks. That is not a fact about customers. It is a fact about the retailer: this business does not invoice on Saturdays, so the file contains no Saturday demand to measure. Sunday is real but small, at £813,827.61, and the peaks land on Tuesday and Thursday, at £2,178,632.61 and £2,203,161.24.",
      },
      {
        type: "p",
        text: "Before fitting a weekday pattern to anything, check whether a zero means nobody wanted to buy or nobody was there to sell. Those two produce identical rows and completely different models.",
      },
      { type: "h2", text: "The forecast is where the honest answer lives" },
      {
        type: "p",
        text: "This is the part the résumé calls predictive modelling, and the most useful first step is not a model at all — it is a baseline to beat. I held back the last 28 days of the file, 12 November to 9 December 2011, trained on everything before it, and scored three simple methods on daily revenue by mean absolute percentage error.",
      },
      {
        type: "ul",
        items: [
          "naive: repeat yesterday's revenue — 33.2% MAPE",
          "seasonal naive: repeat the same weekday last week — 25.3% MAPE",
          "weekday mean: the average of that weekday across the training year — 47.6% MAPE",
        ],
      },
      {
        type: "p",
        text: "The seasonal naive wins and the weekday mean loses to both. That is the interesting result, and it is not really about which method is cleverer. The test window sits inside the Christmas run-up, where demand climbs week on week, so a flat \"typical Thursday\" estimate is pitched too low from the start. When there is a trend, recency beats averaging; an annual weekday mean is the wrong tool the moment the trend is larger than the weekday effect.",
      },
      {
        type: "p",
        text: "Two limits, stated plainly. Twenty-eight days is a short test window, and this is daily revenue rather than per-SKU demand, so the ranking need not hold at the level where it would actually be used. The point of running it is not the 25.3%. It is that any model claiming to forecast has to beat \"same day last week\" to be worth its complexity, and that is a bar a surprising number of models fail.",
      },
      { type: "h2", text: "What I would keep from the original job" },
      {
        type: "ul",
        items: [
          "Clean before you count. 11,805 rows in that file are not sales, and cancellations are not a rounding error.",
          "Rank by concentration, not by catalogue size. The actionable list is 800 SKUs long, not 3,922.",
          "Check whether a zero is absent demand or absent trading before you model it. Saturday is the clean example.",
          "Back-test against a naive baseline every time. If the clever method cannot beat last week, ship the boring one.",
        ],
      },
      {
        type: "p",
        text: "I have deliberately not repeated the 15% figure here. It came from a private dataset I cannot put you in front of, so it stays a claim. What I can put in front of you is the method, and both scripts behind these numbers — the analysis and the chart. Run them against the spreadsheet and the totals are yours to disagree with.",
      },
      {
        type: "file",
        href: "/analysis/retail-trends.py",
        name: "retail-trends.py",
        note: "Cleans the data, ranks the catalogue, and back-tests three forecast baselines. Downloads the dataset on first run, or takes a local .xlsx.",
      },
      {
        type: "file",
        href: "/analysis/monthly-revenue-chart.py",
        name: "monthly-revenue-chart.py",
        note: "Renders the chart above from the same numbers. Needs pandas and openpyxl.",
      },
    ],
  },
  {
    slug: "what-a-generative-ui-would-have-cost",
    title: "What a generative UI would have cost this site",
    description:
      "I measured OpenUI against this portfolio instead of guessing: a spike, the real byte counts, and a version mismatch that turned a documented example into wrong output.",
    date: "2027-01-02",
    tags: ["Performance", "Generative UI", "Decisions"],
    body: [
      {
        type: "p",
        text: "I keep a list of things that might make this site more useful than a PDF. Near the top was a generative UI: let a visitor ask about the work and get a rendered answer back — the audit numbers as a table, the pipeline stages as a chart — instead of another paragraph of prose.",
      },
      {
        type: "p",
        text: "OpenUI is the most serious implementation of that idea I have found. It is MIT licensed, it has around 29,500 stars on GitHub, it defines a compact streaming language for model-generated UI, and it ships React, Vue, Svelte, Angular, SwiftUI and Jetpack Compose runtimes. Its React package wanted React 19 or newer; this site runs 19.3. On paper it was the one to try.",
      },
      {
        type: "p",
        text: "So I spent an afternoon measuring rather than guessing. Here is the bill.",
      },
      { type: "h2", text: "The runtime is ten times the application" },
      {
        type: "ul",
        items: [
          "3,235,484 bytes raw, 901,363 bytes gzipped, for the prebuilt browser bundle's JavaScript",
          "396,606 bytes raw, 38,795 bytes gzipped, for its stylesheet",
          "roughly 940 KB gzipped in two files, before a single token of model output arrives",
        ],
      },
      {
        type: "p",
        text: "For comparison, this entire portfolio — the router, every component, three case studies, the writing section you are reading — is 286.63 kB raw and 91.82 kB gzipped. The generative UI layer would have been about ten times the application it was meant to enhance. The React UI package unpacks to 17.8 MB and pulls in lodash-es, d3-scale, d3-shape, d3-selection, date-fns, lucide-react, remark-gfm and remark-math along with it.",
      },
      {
        type: "p",
        text: "That is survivable if the runtime lives on its own lazy-loaded route, which is what I would have done — the marketing pages would never download it. But 940 KB is still a real thing to ask of a visitor in exchange for one interactive panel.",
      },
      { type: "h2", text: "The bigger problem was that the versions disagreed" },
      {
        type: "p",
        text: "Then I actually rendered a program, and this is where the afternoon got interesting. The browser bundle pins react-lang 1.0 and react-ui 0.18. The published system prompt — the instructions you are meant to hand your model so that it writes valid code — is generated from lang-core 1.x, currently 1.4.3. Two things fell out of that gap.",
      },
      {
        type: "p",
        text: "First, the prompt is explicit that every program must open with root = Stack(...). The pinned component catalog has no Stack. The first program I wrote, rooted exactly the way that prompt requires, came back unknown-component. For a portfolio, that is not an inconvenience — that is the model writing code your renderer refuses to draw.",
      },
      {
        type: "p",
        text: "Second, and worse: Table(cols, rows) is what the published prompt specifies, and the older runtime takes one argument. It does not fail. It renders. I got a table with the column types — the literal words \"string\" and \"number\" — sitting where the data belonged, no visible error, and a quiet message in the console about an excess argument. Silent wrong output is the failure mode you cannot ship, because the visitor has no way to know the table is wrong.",
      },
      { type: "code", snippet: openuiSnippet },
      { type: "h2", text: "And the answer is slow" },
      {
        type: "p",
        text: "Their own published benchmarks, which I would rather quote than my own single run, put time to first token between 769 and 1,851 milliseconds and total duration between 3.3 and 16.9 seconds for a dashboard-shaped answer. Those are reasonable numbers for generated UI. They are also hundreds of times slower than a static page, which answers in the time it takes to paint. Trading instant for sixteen seconds needs a much stronger argument than novelty.",
      },
      { type: "h2", text: "What would change my mind" },
      {
        type: "ul",
        items: [
          "a component library built from this site's own primitives rather than the bundled design system, so the output belongs on the page it appears in instead of arriving in a second visual language",
          "React runtime versions pinned to the same generation as the system prompt actually being sent",
          "a route of its own, lazy-loaded, so nothing on the static pages pays for it",
          "a rate-limited serverless function, because a public endpoint that spends money is an endpoint somebody will eventually find",
        ],
      },
      {
        type: "p",
        text: "That list is a project, not an enhancement. And the honest version of the trade is this: the strongest thing this site has is that it is fast, static and precise. A generative UI puts a model between the reader and the content. I would want to be confident it made the content better rather than merely more impressive.",
      },
      {
        type: "p",
        text: "So it stays on the list rather than on the site. If you have shipped one and the latency turned out not to matter, I would genuinely like to hear why.",
      },
    ],
  },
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
