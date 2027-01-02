/*
 * Client recommendations. Kept as data so the homepage section and the
 * matching case study render the same words, and so the quote can never drift
 * between the two places it appears.
 */
export const testimonials = [
  {
    projectSlug: "gamblers-hotline-zimbabwe",
    name: "Cedric Ndoro",
    context: "Gamblers Hotline Zimbabwe",
    paragraphs: [
      "Working with Phillip has been an absolute pleasure. I was impressed with his attention to detail, his communication skills and his professional approach to timelines and processes. He was very helpful in explaining the logic adopted for the site and always went the extra mile when it came to the final stages of the site.",
      "I highly recommend working with him!",
    ],
  },
];

/** The recommendation for a given case study, or undefined if it has none. */
export function getTestimonial(projectSlug) {
  return testimonials.find(
    (testimonial) => testimonial.projectSlug === projectSlug
  );
}
