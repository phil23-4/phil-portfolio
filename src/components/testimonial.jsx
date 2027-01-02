import { testimonials } from "../data/testimonials";
import Reveal from "./reveal";
import TestimonialQuote from "./testimonial-quote";

export default function Testimonial() {
  return (
    <Reveal
      id="testimonial"
      aria-labelledby="testimonial-title"
      className="shell scroll-mt-24 pb-16 sm:pb-20"
    >
      <hr className="rule" />

      <h2 id="testimonial-title" className="label mt-12 sm:mt-16">
        Recommendation
      </h2>

      <div className="mt-10 flex flex-col gap-12">
        {testimonials.map((testimonial) => (
          <TestimonialQuote
            key={testimonial.name}
            name={testimonial.name}
            context={testimonial.context}
            paragraphs={testimonial.paragraphs}
          />
        ))}
      </div>
    </Reveal>
  );
}
