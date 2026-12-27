import Reveal from "./reveal";

export default function About() {
  return (
    <Reveal
      id="about"
      aria-labelledby="about-title"
      className="shell scroll-mt-24 pb-16 sm:pb-20"
    >
      <hr className="rule" />

      <h2 id="about-title" className="label mt-12 sm:mt-16">
        About
      </h2>

      <p className="display mt-8 max-w-3xl text-2xl leading-[1.35] sm:text-3xl">
        I combine applied statistics with full-stack engineering, using data to
        understand problems and software to turn those answers into reliable,
        usable products.
      </p>
    </Reveal>
  );
}
