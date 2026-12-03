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
      <div className="overflow-hidden bg-stone-50 py-24">
        <div className="mx-auto max-w-6xl px-10 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0 lg:pt-20">
            <p className="text-xl font-bold tracking-wide leading-10 text-gray-800 sm:text-xl">
              <span className="text-orange-600"> /</span> MY PROJECTS
            </p>
            <h2
              id="projects-title"
              className="text-2xl font-bold tracking-wide leading-10 text-gray-800 sm:text-5xl mt-6"
            >
              What I&apos;ve built.
            </h2>
          </div>
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative mt-12 min-h-[35vh] rounded-xl border border-gray-200 transition duration-300 ease-out hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none md:min-h-[75vh]"
              style={{
                background: `url(${project.image})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "contain",
                backgroundPosition: "center",
              }}
            >
              <span className="absolute top-0 end-0 rounded-se-xl rounded-es-xl text-xs font-medium bg-gray-800 text-white py-1.5 px-3 ">
                Featured Project
              </span>
              <div className="relative z-10 mx-auto mt-28 max-w-xs p-6 text-center md:absolute md:bottom-0 md:start-0 md:end-0 md:mt-0 md:max-w-lg md:mx-0 md:text-start">
                {/* <!-- Card --> */}
                <div className="inline-block rounded-lg bg-white px-5 py-4 transition-shadow duration-300 group-hover:shadow-md motion-reduce:transition-none md:p-7">
                  <div className="md:block">
                    <h3 className="text-base font-bold text-gray-800">
                      {project.name}
                    </h3>
                    <dl className="mt-3 space-y-2 text-gray-800">
                      <div>
                        <dt className="inline font-bold">The Challenge:</dt>{" "}
                        <dd className="inline">{project.challenge}</dd>
                      </div>
                      <div>
                        <dt className="inline font-bold">The Solution:</dt>{" "}
                        <dd className="inline">{project.solution}</dd>
                      </div>
                      <div>
                        <dt className="inline font-bold">The Result:</dt>{" "}
                        <dd className="inline">
                          <strong className="font-bold text-emerald-700 dark:text-emerald-300">
                            {project.result}
                          </strong>
                        </dd>
                      </div>
                    </dl>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="py-1.5 px-3 bg-white text-gray-600 border border-gray-200 text-xs sm:text-sm rounded-xl "
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className="md:mt-8">
                    <a
                      className="group flex group-hover:scale-x-105 mt-8 items-center gap-2 text-sm font-medium text-gray-800 hover:text-gray-500"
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
                </div>
                {/* <!-- End Card --> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
