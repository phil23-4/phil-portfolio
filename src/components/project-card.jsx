import PropTypes from "prop-types";

export default function ProjectCard({
  title,
  challenge,
  solution,
  result,
  link,
  image,
  tools,
}) {
  return (
    <article className="group mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 ease-out hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none sm:mt-12 dark:bg-slate-800">
      <div className="relative">
        <img
          src={image}
          alt={`Preview of the ${title} website`}
          width="1341"
          height="697"
          loading="lazy"
          decoding="async"
          className="aspect-[16/9] w-full object-cover object-top sm:aspect-[2/1] lg:aspect-[16/7]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-gray-900/90 px-3 py-1.5 text-xs font-semibold text-white shadow-sm sm:left-6 sm:top-6">
          Featured Project
        </span>
      </div>
      <div className="p-5 sm:p-7 lg:p-9">
        <h3 className="text-xl font-bold leading-tight text-gray-800 sm:text-2xl">
          {title}
        </h3>
        <dl className="mt-4 grid gap-4 text-sm leading-6 text-gray-700 sm:text-base lg:grid-cols-3">
          <div className="min-w-0">
            <dt className="inline font-bold">The Challenge:</dt>{" "}
            <dd className="inline">{challenge}</dd>
          </div>
          <div className="min-w-0">
            <dt className="inline font-bold">The Solution:</dt>{" "}
            <dd className="inline">{solution}</dd>
          </div>
          <div className="min-w-0 rounded-xl bg-emerald-50 p-4 dark:bg-emerald-950/40">
            <dt className="inline font-bold">The Result:</dt>{" "}
            <dd className="inline">
              <strong className="font-bold text-emerald-800 dark:text-emerald-300">
                {result}
              </strong>
            </dd>
          </div>
        </dl>
        <div className="mt-4 flex flex-wrap gap-2">
          {tools.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-gray-200 bg-stone-50 px-3 py-1.5 text-xs text-gray-700 sm:text-sm dark:bg-slate-900 dark:text-gray-200"
            >
              {tool}
            </span>
          ))}
        </div>
        <a
          className="group mt-5 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-gray-800 transition-colors hover:text-gray-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 dark:focus-visible:outline-emerald-300 sm:mt-7"
          href={link}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit website
          <svg
            className="flex-shrink-0 size-4 transition ease-in-out group-hover:translate-x-1 group-focus:translate-x-1"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7 17L17 7M17 7H7M17 7V17"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </article>
  );
}

ProjectCard.propTypes = {
  title: PropTypes.string.isRequired,
  challenge: PropTypes.string.isRequired,
  solution: PropTypes.string.isRequired,
  result: PropTypes.string.isRequired,
  link: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  tools: PropTypes.arrayOf(PropTypes.string).isRequired,
};
