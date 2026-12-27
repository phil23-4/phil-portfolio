import { Link } from "../router";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="shell pt-16 pb-24 sm:pt-24 sm:pb-32"
    >
      <p className="label rise flex items-center gap-2">
        <span className="label-dot" aria-hidden="true" />
        Data Analyst &amp; Software Developer
      </p>

      <h1
        id="hero-title"
        className="display rise mt-6 text-4xl leading-[1.06] [animation-delay:80ms] sm:text-5xl lg:text-6xl"
      >
        I find the story in the data, then build the software that puts it to
        work.
      </h1>

      <p className="rise mt-8 max-w-2xl text-lg leading-8 text-muted-foreground [animation-delay:160ms] sm:text-xl">
        Four years across analytics and engineering, grounded in a master&rsquo;s
        in applied statistics and a bachelor&rsquo;s in computer science and
        technology.
      </p>

      <div className="rise mt-10 flex flex-wrap gap-3 [animation-delay:240ms]">
        <Link to="/#contact" className="btn">
          Get in touch
        </Link>
        <Link to="/#projects" className="btn-outline">
          See my projects
        </Link>
      </div>
    </section>
  );
}
