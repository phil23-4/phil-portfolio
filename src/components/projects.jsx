import amasunday from "../assets/images/amasunday.webp";

const projects = [
  {
    id: 1,
    name: "AMA Sunday Farmers Market",
    challenge:
      "Local agricultural markets in Harare struggled with fragmented communication and decentralized vendor management, making it difficult for buyers and farmers to connect.",
    solution:
      "Developed a centralized, responsive web platform to facilitate direct farm-to-consumer sales. Built with Next.js and Tailwind CSS, the site features a streamlined registration process for vendors and a dynamic gallery for seasonal produce.",
    result:
      "Successfully onboarded 70 local farmers prior to launch and reduced vendor registration time by 50%.",
    link: "https://ama-sundays-market.vercel.app/",
    image: amasunday,
    tools: ["HTML", "React", "Tailwind CSS", "Next.js"],
  },
];
export default function Projects() {
  return (
    <div aria-labelledby="projects-title">
      <div className="overflow-hidden bg-stone-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0 lg:pt-20">
            <p className="text-sm font-bold tracking-wide leading-7 text-gray-800 sm:text-xl sm:leading-10">
              <span className="text-orange-600"> /</span> MY PROJECTS
            </p>
            <h2
              id="projects-title"
              className="mt-4 text-3xl font-bold tracking-tight leading-tight text-gray-800 sm:mt-6 sm:text-5xl sm:leading-10"
            >
              What I&apos;ve built.
            </h2>
          </div>
          {projects.map((project) => (
            <article
              key={project.id}
              className="group mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 ease-out hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none sm:mt-12 dark:bg-slate-800"
            >
              <div className="relative">
                <img
                  src={project.image}
                  alt="Preview of the AMA Sunday Farmers Market website"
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
                  {project.name}
                </h3>
                <dl className="mt-4 grid gap-4 text-sm leading-6 text-gray-700 sm:text-base lg:grid-cols-3">
                  <div className="min-w-0">
                    <dt className="inline font-bold">The Challenge:</dt>{" "}
                    <dd className="inline">{project.challenge}</dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="inline font-bold">The Solution:</dt>{" "}
                    <dd className="inline">{project.solution}</dd>
                  </div>
                  <div className="min-w-0 rounded-xl bg-emerald-50 p-4 dark:bg-emerald-950/40">
                    <dt className="inline font-bold">The Result:</dt>{" "}
                    <dd className="inline">
                      <strong className="font-bold text-emerald-800 dark:text-emerald-300">
                        {project.result}
                      </strong>
                    </dd>
                  </div>
                </dl>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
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
                  href={project.link}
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
          ))}
        </div>
      </div>
    </div>
  );
}
