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
  "ama-sunday-farmers-market": {
    title: "AMA Sunday Farmers Market — Case Study | Phillip Francis Chapita",
    description:
      "A centralized, responsive web platform that connects farmers and buyers directly, with vendor registration and a dynamic gallery for seasonal produce.",
    image: "amasunday",
    imageWidth: "1341",
    imageHeight: "697",
  },
};
