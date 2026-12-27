/*
 * Single source of truth for per-route metadata. Consumed by both the client
 * (see src/hooks/use-document-meta.js) and the build-time prerender script
 * (see scripts/prerender.mjs), so the two can never drift apart.
 *
 * Keep this module free of imports of bundled assets: scripts/prerender.mjs
 * runs in plain Node and cannot resolve .webp/.css imports.
 */

export const SITE_URL = "https://www.phillipchapita.com";

export const HOME_META = {
  title: "Phillip Francis Chapita | Software Developer & Data Scientist",
  description:
    "Phillip Francis Chapita is an experienced software developer and data analyst adept at complex data analysis, manipulation, and visualization.",
};

export const PROJECT_META = {
  "visit-zimbabwe": {
    title: "Visit Zimbabwe — Tourism Platform Case Study | Phillip Francis Chapita",
    description:
      "A full-stack Zimbabwe tourism platform with a Next.js traveller-facing application, a separate administrative interface and a Node.js/Express REST API backed by MongoDB.",
    image: "vision",
    imageWidth: "1351",
    imageHeight: "686",
  },
  "gamblers-hotline-zimbabwe": {
    title: "Gamblers Hotline Zimbabwe — Support Platform Case Study | Phillip Francis Chapita",
    description:
      "An accessible React and TypeScript support platform with crisis-navigation tools, self-help resources, appointment interfaces and a LocalStorage-backed admin CMS.",
    image: "gambleshotlinezimbabwe",
    imageWidth: "3380",
    imageHeight: "1848",
  },
  "financial-pipeline": {
    title: "Financial Pipeline Extractor — Data Engineering Case Study | Phillip Francis Chapita",
    description:
      "A Python financial-document ingestion pipeline for PDF and HTML/XBRL filings, with metadata extraction, Pydantic validation and SurrealDB graph persistence.",
    image: "preview",
    imageWidth: "1200",
    imageHeight: "630",
  },
};
