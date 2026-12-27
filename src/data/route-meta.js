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
    name: "Visit Zimbabwe",
    title: "Visit Zimbabwe — Tourism Platform Case Study | Phillip Francis Chapita",
    description:
      "A full-stack Zimbabwe tourism platform with a Next.js traveller-facing application, a separate administrative interface and a Node.js/Express REST API backed by MongoDB.",
    image: "visitzim-live",
    imageWidth: "1351",
    imageHeight: "686",
    schemaType: "SoftwareApplication",
    applicationUrl: "https://zim-tourism.vercel.app/",
    applicationCategory: "Travel",
    programmingLanguage: ["JavaScript", "Node.js", "Next.js"],
  },
  "gamblers-hotline-zimbabwe": {
    name: "Gamblers Hotline Zimbabwe",
    title: "Gamblers Hotline Zimbabwe — Support Platform Case Study | Phillip Francis Chapita",
    description:
      "A working React and TypeScript prototype created for Cedric Ndoro to demonstrate a confidential, accessible support platform for people affected by problem gambling in Zimbabwe.",
    image: "gambleshotlinezimbabwe",
    imageWidth: "3380",
    imageHeight: "1848",
    schemaType: "SoftwareApplication",
    applicationUrl: "https://www.gamblershotlinezimbabwe.co.zw/",
    applicationCategory: "Health and wellness",
    programmingLanguage: ["TypeScript", "React"],
  },
  "financial-pipeline": {
    name: "Financial Pipeline Extractor",
    title: "Financial Pipeline Extractor — Data Engineering Case Study | Phillip Francis Chapita",
    description:
      "A Python financial-document ingestion pipeline for PDF and HTML/XBRL filings, with metadata extraction, Pydantic validation and SurrealDB graph persistence.",
    image: "preview",
    imageWidth: "1200",
    imageHeight: "630",
    schemaType: "SoftwareSourceCode",
    codeRepository: "https://github.com/phil23-4/financial-pipeline",
    programmingLanguage: "Python",
  },
};

export function getProjectSchema(meta, url, image) {
  const schema = {
    "@context": "https://schema.org",
    "@type": meta.schemaType,
    name: meta.name,
    description: meta.description,
    url,
    image,
    author: {
      "@type": "Person",
      name: "Phillip Francis Chapita",
      url: SITE_URL,
    },
  };

  if (meta.applicationUrl) {
    schema.installUrl = meta.applicationUrl;
  }
  if (meta.codeRepository) {
    schema.codeRepository = meta.codeRepository;
  }
  if (meta.applicationCategory) {
    schema.applicationCategory = meta.applicationCategory;
  }
  if (meta.programmingLanguage) {
    schema.programmingLanguage = meta.programmingLanguage;
  }

  return schema;
}
