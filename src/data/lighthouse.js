/*
 * Lighthouse results for the deployed projects, kept in one place so the case-study
 * metrics blocks and the homepage chart can never disagree.
 *
 * These are the raw scores from the audits that were actually run; nothing here is
 * estimated. Update the numbers (and LIGHTHOUSE_CAPTION) together after a new run.
 *
 * `url` records the deployment each audit was run against. It is not always the
 * same host as the case study's liveLink, so do not assume the two match.
 */
export const LIGHTHOUSE_CAPTION =
  "Lighthouse 12, mobile emulation, on the live deployment, January 2027.";

export const lighthouseMetrics = [
  { key: "performance", label: "Performance" },
  { key: "accessibility", label: "Accessibility" },
  { key: "seo", label: "SEO" },
];

export const lighthouseAudits = [
  {
    slug: "zivazim",
    name: "ZivaZim",
    url: "https://zim-tourism.vercel.app/",
    performance: 92,
    accessibility: 97,
    seo: 100,
  },
  {
    slug: "gamblers-hotline-zimbabwe",
    name: "Gamblers Hotline Zimbabwe",
    url: "https://gamblershotlinezw.vercel.app/",
    performance: 92,
    accessibility: 79,
    seo: 91,
  },
];

/** Case-study metric rows for a deployed project, or [] if it was never audited. */
export function lighthouseProjectMetrics(slug) {
  const audit = lighthouseAudits.find((entry) => entry.slug === slug);

  if (!audit) return [];

  return lighthouseMetrics.map((metric) => ({
    value: String(audit[metric.key]),
    label: `Lighthouse ${metric.label}`,
  }));
}
