import PropTypes from "prop-types";

/** Shared presentation for a recommendation quote. */
export default function TestimonialQuote({ name, context, paragraphs }) {
  return (
    <figure>
      <blockquote className="flex max-w-3xl flex-col gap-5">
        {paragraphs.map((paragraph) => (
          <p
            key={paragraph}
            className="display text-xl leading-[1.5] sm:text-2xl"
          >
            {paragraph}
          </p>
        ))}
      </blockquote>
      <figcaption className="mt-6 text-sm text-muted-foreground">
        <span className="font-medium text-foreground">{name}</span>
        {" \u2014 "}
        {context}
      </figcaption>
    </figure>
  );
}

TestimonialQuote.propTypes = {
  name: PropTypes.string.isRequired,
  context: PropTypes.string.isRequired,
  paragraphs: PropTypes.arrayOf(PropTypes.string).isRequired,
};
