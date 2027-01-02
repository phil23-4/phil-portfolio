/*
 * Single source of truth for per-route metadata. Consumed by both the client
 * (see src/hooks/use-document-meta.js) and the build-time prerender script
 * (see scripts/prerender.mjs), so the two can never drift apart.
 *
 * Keep this module free of imports of bundled assets: scripts/prerender.mjs
 * runs in plain Node and cannot resolve .webp/.css imports. The posts import
 * below is safe because src/data/posts.js only pulls in plain data, but it must
 * keep the .js extension for Node's ESM resolver.
 */

import { posts } from "./posts.js";

export const SITE_URL = "https://www.phillipchapita.com";

export const HOME_META = {
  title: "Phillip Francis Chapita | Data Analyst & Software Developer",
  description:
    "Phillip Francis Chapita is an experienced data analyst and software developer adept at complex data analysis, manipulation, and visualization.",
};

export const PROJECT_META = {
  zivazim: {
    name: "ZivaZim",
    title: "ZivaZim — Discover the Beauty of Zimbabwe | Phillip Francis Chapita",
    description:
      "A full-stack Zimbabwe tourism platform with a Next.js traveller-facing application, a separate administrative interface and a Node.js/Express REST API backed by MongoDB.",
    image: "zivazim-live",
    imageWidth: "1600",
    imageHeight: "800",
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
    image: "financial-pipeline",
    imageWidth: "1351",
    imageHeight: "686",
    schemaType: "SoftwareSourceCode",
    codeRepository: "https://github.com/phil23-4/financial-pipeline",
    programmingLanguage: "Python",
  },
};

export const WRITING_META = {
  title: "Writing | Phillip Francis Chapita",
  description:
    "Notes on data analysis, software engineering and the decisions behind the projects in this portfolio.",
  image: "preview",
  imageWidth: "1200",
  imageHeight: "630",
};

export const RESUME_META = {
  title: "Résumé | Phillip Francis Chapita",
  description:
    "The résumé of Phillip Francis Chapita, a data analyst and software developer based in Shanghai: experience, education and skills, with downloadable PDF versions.",
  image: "preview",
  imageWidth: "1200",
  imageHeight: "630",
};

export const POST_META = Object.fromEntries(
  posts.map((post) => [
    post.slug,
    {
      name: post.title,
      title: `${post.title} | Phillip Francis Chapita`,
      description: post.description,
      date: post.date,
      image: "preview",
      imageWidth: "1200",
      imageHeight: "630",
      schemaType: "BlogPosting",
    },
  ])
);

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
  if (meta.date) {
    schema.datePublished = meta.date;
  }

  return schema;
}
