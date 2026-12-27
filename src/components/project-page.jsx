import PropTypes from "prop-types";
import { track } from "@vercel/analytics";
import { Link } from "../router";

function BrowserFrame({ image, imageAlt }) {
  return (
    <div className="mt-14 overflow-hidden rounded-xl border border-border bg-card shadow-sm sm:mt-16">
      <div className="flex h-11 items-center gap-2 border-b border-border px-4">
        <span className="size-2.5 rounded-full bg-faint/50" aria-hidden="true" />
        <span className="size-2.5 rounded-full bg-faint/50" aria-hidden="true" />
        <span className="size-2.5 rounded-full bg-faint/50" aria-hidden="true" />
        <span className="ml-3 h-5 flex-1 rounded-full bg-muted" aria-hidden="true" />
      </div>
      <img
        src={image}
        alt={imageAlt}
        width={1351}
        height={686}
        loading="lazy"
        decoding="async"
        className="w-full"
      />
    </div>
  );
}

BrowserFrame.propTypes = {
  image: PropTypes.string.isRequired,
  imageAlt: PropTypes.string.isRequired,
};

export default function ProjectPage({ project }) {
  const {
    slug,
    title,
    category,
    summary,
    link,
    linkLabel,
    image,
    imageAlt,
    credit,
    stats,
    comparison,
    problem,
    steps,
    outcome,
    tools,
  } = project;

  return (
    <article className="shell pt-16 pb-24 sm:pt-24">
      <p className="label flex items-center gap-2">
        <span className="label-dot" aria-hidden="true" />
        {category}
      </p>

      <h1 className="display mt-6 text-5xl leading-[1.03] sm:text-6xl lg:text-7xl">
        {title}
      </h1>

      <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground">{summary}</p>

      {credit && (
        <p className="mt-5 text-sm text-faint">
          <span className="font-medium text-foreground">Project credit:</span>{" "}
          {credit}
        </p>
      )}

      {link && (
        <a
          className="btn mt-8"
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            track("Project Link Clicked", { project: slug, location: "case-study" })
          }
        >
          {linkLabel || "Visit the live site"}
        </a>
      )}

      {image && <BrowserFrame image={image} imageAlt={imageAlt} />}

      {stats?.length > 0 && (
        <dl className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-card px-6 py-8 sm:px-8">
              <dt className="text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="display mt-2 text-5xl text-foreground">{stat.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {comparison && (
        <section aria-labelledby="comparison-title" className="mt-20 sm:mt-28">
          <hr className="rule" />
          <h2 id="comparison-title" className="label mt-16">
            Before &amp; after
          </h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch">
            <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
              <p className="label">Before</p>
              <h3 className="display mt-4 text-2xl">{comparison.before.title}</h3>
              <p className="mt-3 leading-7 text-muted-foreground">
                {comparison.before.body}
              </p>
            </div>
            <div
              className="flex items-center justify-center text-2xl text-faint"
              aria-hidden="true"
            >
              <span className="lg:hidden">&darr;</span>
              <span className="hidden lg:inline">&rarr;</span>
            </div>
            <div className="rounded-xl border border-highlight/40 bg-card p-6 sm:p-8">
              <p className="label text-highlight">After</p>
              <h3 className="display mt-4 text-2xl">{comparison.after.title}</h3>
              <p className="mt-3 leading-7 text-muted-foreground">
                {comparison.after.body}
              </p>
            </div>
          </div>
        </section>
      )}

      {problem?.intro && (
        <section aria-labelledby="problem-title" className="mt-20 sm:mt-28">
          <hr className="rule" />
          <h2 id="problem-title" className="label mt-16">
            The problem
          </h2>

          <p className="display mt-8 max-w-3xl text-2xl leading-[1.4] sm:text-3xl">
            {problem.intro}
          </p>

          {problem.points.length > 0 && (
            <ul className="mt-14 flex max-w-3xl flex-col gap-10">
              {problem.points.map((point) => (
                <li key={point.heading} className="flex gap-3">
                  <span
                    className="mt-3 size-1.5 shrink-0 rounded-full bg-faint"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-medium text-foreground">{point.heading}</h3>
                    <p className="mt-2 leading-7 text-muted-foreground">{point.body}</p>
                    {point.solution && (
                      <p className="mt-3 leading-7 text-muted-foreground">
                        <span className="font-medium text-foreground">
                          How it is solved:{" "}
                        </span>
                        {point.solution}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {steps.length > 0 && (
        <section aria-labelledby="steps-title" className="mt-20 sm:mt-28">
          <hr className="rule" />
          <h2 id="steps-title" className="label mt-16">
            Steps taken
          </h2>

          <div className="mt-12 flex flex-col">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="grid gap-x-10 gap-y-3 border-t border-border py-10 first:border-t-0 first:pt-0 sm:grid-cols-[10rem_1fr]"
              >
                <p className="text-sm text-faint">
                  Step {String(index + 1).padStart(2, "0")}
                </p>
                <div>
                  <h3 className="display text-2xl sm:text-3xl">{step.title}</h3>
                  <p className="mt-3 max-w-2xl leading-8 text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {outcome && (
        <section aria-labelledby="outcome-title" className="mt-20 sm:mt-28">
          <hr className="rule" />
          <h2 id="outcome-title" className="label mt-16">
            Outcome
          </h2>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-foreground">{outcome}</p>
        </section>
      )}

      {tools.length > 0 && (
        <section aria-labelledby="tools-title" className="mt-20 sm:mt-28">
          <hr className="rule" />
          <h2 id="tools-title" className="label mt-16">
            Tools
          </h2>
          <div className="mt-8 flex flex-wrap gap-2">
            {tools.map((tool) => (
              <span key={tool} className="pill">
                {tool}
              </span>
            ))}
          </div>
        </section>
      )}

      <hr className="rule mt-20 sm:mt-28" />
      <Link
        to="/#projects"
        className="mt-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <span aria-hidden="true">&larr;</span> All projects
      </Link>
    </article>
  );
}

ProjectPage.propTypes = {
  project: PropTypes.shape({
    slug: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    summary: PropTypes.string.isRequired,
    link: PropTypes.string,
    linkLabel: PropTypes.string,
    image: PropTypes.string,
    imageAlt: PropTypes.string,
    credit: PropTypes.string,
    stats: PropTypes.arrayOf(
      PropTypes.shape({
        value: PropTypes.string.isRequired,
        label: PropTypes.string.isRequired,
      })
    ),
    comparison: PropTypes.shape({
      before: PropTypes.shape({
        title: PropTypes.string.isRequired,
        body: PropTypes.string.isRequired,
      }).isRequired,
      after: PropTypes.shape({
        title: PropTypes.string.isRequired,
        body: PropTypes.string.isRequired,
      }).isRequired,
    }),
    problem: PropTypes.shape({
      intro: PropTypes.string,
      points: PropTypes.arrayOf(
        PropTypes.shape({
          heading: PropTypes.string.isRequired,
          body: PropTypes.string.isRequired,
          solution: PropTypes.string,
        })
      ),
    }),
    steps: PropTypes.arrayOf(
      PropTypes.shape({
        title: PropTypes.string.isRequired,
        body: PropTypes.string.isRequired,
      })
    ),
    outcome: PropTypes.string,
    tools: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
};
