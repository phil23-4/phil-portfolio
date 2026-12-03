import sittingIllustration from "../assets/images/sitting.svg";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-gradient-to-br from-stone-50 via-white to-emerald-50/70 py-16 transition-colors duration-300 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 motion-reduce:transition-none sm:py-20 lg:min-h-[calc(100vh-80px)] lg:py-24"
    >
      <div
        className="pointer-events-none absolute -right-36 -top-40 -z-10 size-[30rem] rounded-full bg-emerald-200/30 blur-3xl dark:bg-emerald-400/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-48 -left-40 -z-10 size-[28rem] rounded-full bg-sky-200/30 blur-3xl dark:bg-blue-500/10"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-xl py-4 sm:py-8">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-800/15 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-800 shadow-sm backdrop-blur dark:border-emerald-200/15 dark:bg-slate-800/80 dark:text-emerald-200 sm:text-sm">
              <span
                className="size-2 rounded-full bg-emerald-600 dark:bg-emerald-300"
                aria-hidden="true"
              />
              Software Developer &amp; Data Scientist
            </p>
            <h1
              id="hero-title"
              className="text-5xl font-extrabold leading-[1.02] tracking-[-0.055em] text-black sm:text-6xl lg:text-7xl"
            >
              Phillip{" "}
              <span className="text-emerald-700 dark:text-emerald-300">F.</span>{" "}
              Chapita
            </h1>
            <p className="mt-7 max-w-xl text-xl font-medium leading-8 text-slate-700 dark:text-slate-200 sm:text-2xl sm:leading-9">
              I build full-stack web applications and predictive models that
              turn complex problems into clear, useful solutions.
            </p>
            <p className="mt-4 max-w-xl leading-7 text-slate-600 dark:text-slate-300">
              Combining a Computer Science foundation with an Applied Statistics
              background, I bring engineering discipline and data-driven insight
              to every product I ship.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-slate-700 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 dark:focus-visible:outline-emerald-300 motion-reduce:transform-none motion-reduce:transition-none"
                href="#projects"
              >
                Browse Portfolio
              </a>
              <a
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-400/70 bg-white/60 px-6 py-3 text-sm font-semibold text-slate-900 transition duration-200 hover:-translate-y-0.5 hover:border-slate-600 hover:bg-white hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 dark:border-slate-500 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:border-slate-300 dark:hover:bg-slate-700 dark:focus-visible:outline-emerald-300 motion-reduce:transform-none motion-reduce:transition-none"
                href="#contact"
              >
                Contact Me
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[480px] rounded-[2rem] border border-emerald-950/10 bg-white/55 p-5 shadow-[0_24px_80px_-32px_rgba(15,23,42,0.28)] backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/55 dark:shadow-[0_24px_80px_-32px_rgba(0,0,0,0.7)] sm:p-8">
              <div
                className="pointer-events-none absolute inset-8 rounded-full bg-gradient-to-br from-accent/50 via-emerald-100/50 to-sky-200/50 blur-2xl dark:from-emerald-300/15 dark:via-blue-400/10 dark:to-violet-400/10"
                aria-hidden="true"
              />
              <img
                src={sittingIllustration}
                alt="Illustration of Phillip Chapita sitting"
                width="250"
                height="335"
                loading="eager"
                // React 18 passes lowercase HTML attributes through to the DOM.
                // eslint-disable-next-line react/no-unknown-property
                fetchpriority="high"
                decoding="async"
                className="relative mx-auto h-auto max-h-[520px] w-full max-w-[390px] scale-x-[-1] object-contain drop-shadow-[0_18px_20px_rgba(15,23,42,0.12)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
