// src/components/About.js
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCss3Alt,
  faPython,
  faFigma,
  faReact,
  faJs,
  faHtml5,
  faMicrosoft,
} from "@fortawesome/free-brands-svg-icons";
import work from "../assets/images/work.svg";
import person from "../assets/images/person.svg";
import standing from "../assets/images/standing.svg";

const experience = [
  {
    date: "July 2024 - Present",
    role: "Software Developer (Remote Freelancer)",
    company: "CETNOPH Enterprises",
    achievements: [
      "Engineered and shipped high-quality cross-platform digital experiences and design systems for diverse clients using React, JavaScript, and CSS.",
      "Collaborated with design teams using Figma to translate wireframes into responsive, user-centric web applications.",
      {
        before: "Improved page load times by ",
        metric: "20%",
        after: " across client sites by optimizing React components.",
      },
    ],
    tools: [
      {
        id: 0,
        name: "React",
        icon: faReact,
      },
      {
        id: 1,
        name: "Figma",
        icon: faFigma,
      },
      {
        id: 2,
        name: "Javascript",
        icon: faJs,
      },
      {
        id: 3,
        name: "CSS",
        icon: faCss3Alt,
      },
    ],
  },
  {
    date: "Jan - June 2024",
    role: "Web Developer",
    company: "Freelancer",
    achievements: [
      "Developed and deployed production-ready code for client websites using HTML, CSS, and React.",
      "Conducted rigorous quality assurance and cross-browser testing to ensure mobile responsiveness and bug-free deployment.",
      {
        before: "Delivered 4 client projects on time, maintaining a ",
        metric: "100%",
        after: " client satisfaction rate.",

      },
    ],
    tools: [
      {
        id: 0,
        name: "HTML",
        icon: faHtml5,
      },
      {
        id: 1,
        name: "CSS",
        icon: faCss3Alt,
      },
      {
        id: 2,
        name: "React",
        icon: faReact,
      },
    ],
  },
  {
    date: "2021 - 2023",
    role: "Data Analyst",
    company: "Talk City (PVT) Ltd",
    achievements: [
      "Analyzed historical sales data to uncover consumer trends and purchasing patterns.",
      "Built predictive models in Python and applied regression analysis to forecast future sales demand.",
      {
        before: "Improved inventory management by ",
        metric: "15%",
        after:
          ", reducing stock shortages and optimizing supply chain planning.",
      },
    ],
    tools: [
      {
        id: 0,
        name: "Python",
        icon: faPython,
      },
      {
        id: 1,
        name: "Excel",
        icon: faMicrosoft,
      },
    ],
  },
];

const education = [
  {
    name: "MSc. Applied Statistics",
    date: "2018 - 2021",
    school: "Zhejiang University of Science and Technology (Hangzhou, China)",
  },
  {
    name: "BSc. Computer Science and Technology",
    date: "2014 - 2018",
    school: "Zhejiang University of Science and Technology (Hangzhou, China)",
  },
];
export default function About() {
  return (
    <div aria-labelledby="about-title">
      <div className="overflow-hidden bg-stone-100 py-16 sm:py-20 lg:py-24 lg:pt-40">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <p className="text-sm font-bold tracking-wide uppercase leading-7 text-gray-800 sm:text-xl sm:leading-10">
            <span className="text-orange-600 "> /</span> About Me
          </p>
          <div className="flex flex-col md:flex-row">
            <div className="basis-1/2 md:basis-2/4">
              <h2
                id="about-title"
                className="mt-4 text-3xl font-bold tracking-tight leading-tight text-gray-800 sm:mt-6 sm:text-5xl sm:leading-10"
              >
                A bit about myself
              </h2>
              <p className="mt-5 text-base leading-7 text-pretty text-gray-600 sm:mt-6">
                I am a developer from Zimbabwe with a dual focus: building scalable software and analyzing complex data.
              </p>
              <p className="mt-4 text-base leading-7 text-gray-600">
                My journey began with a Bachelor’s degree in Computer Science, where I developed a strong foundation in software architecture and problem-solving. I later pursued a Master’s degree in Applied Statistics because I wanted to understand the data driving user behavior and business decisions.
              </p>
              <p className="mt-4 text-base leading-7 text-gray-600">
                Today, I work at the intersection of code and data. Whether I am engineering a responsive front-end interface, backend services, or building regression models to forecast sales trends, my goal is to deliver software that is both functional and data-driven.
              </p>
            </div>
            <div className="basis-1/2 md:basis-1/3">
              <div className="mx-auto max-w-2xl lg:mx-0">
                <img
                  src={person}
                  alt=""
                  width="414"
                  height="456"
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full scale-x-[-1]"
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row">
            <div className="basis-full md:basis-1/2 order-3 md:order-none">
              <div className="mx-auto max-w-2xl lg:mx-0">
                <img
                  src={standing}
                  alt=""
                  width="314"
                  height="410"
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>

            <div className="basis-full md:basis-1/2">
              <div className="mx-auto max-w-2xl lg:mx-0">
                <h3 className="mt-10 text-2xl font-bold tracking-tight text-gray-900 sm:mt-16">
                  Work Experience
                </h3>
                {/* <!-- Timeline --> */}
                <div className="mt-8">
                  {/* <!-- Item --> */}
                  {experience.map((exp) => (
                    <div key={exp.company} className="flex flex-col gap-y-2 border-b border-gray-200 py-5 last:border-0 sm:flex-row sm:gap-x-4 sm:border-0 sm:py-0">
                      {/* <!-- Left Content --> */}
                      <div className="w-full text-start sm:w-1/4 sm:pt-1 sm:text-end">
                        <span className="text-xs font-semibold text-gray-800 sm:text-xs">
                          {exp.date}
                        </span>
                      </div>
                      {/* <!-- End Left Content --> */}

                      {/* <!-- Icon --> */}
                      <div className="relative hidden last:after:hidden after:absolute after:top-7 after:bottom-0 after:start-3.5 after:w-px after:-translate-x-[0.5px] after:bg-gray-200 sm:block">
                        <div className="relative z-10 size-7 flex justify-center items-center">
                          <div className="size-2 rounded-full bg-gray-400"></div>
                        </div>
                      </div>
                      {/* <!-- End Icon --> */}

                      {/* <!-- Right Content --> */}
                      <div className="w-full grow pt-0.5 pb-2 sm:w-3/4 sm:pb-8">
                        <h4 className="font-bold leading-6 text-gray-800 sm:flex sm:gap-x-1.5">
                          {exp.role} @ {exp.company}
                        </h4>
                        <ul className="mt-2 list-disc space-y-2 ps-5 text-sm leading-6 text-gray-600 text-pretty sm:text-base">
                          {exp.achievements.map((achievement) => (
                            <li
                              key={
                                typeof achievement === "string"
                                  ? achievement
                                  : achievement.metric
                              }
                            >
                              {typeof achievement === "string" ? (
                                achievement
                              ) : (
                                <>
                                  {achievement.before}
                                  <strong className="font-bold text-emerald-700 dark:text-emerald-300">
                                    {achievement.metric}
                                  </strong>
                                  {achievement.after}
                                </>
                              )}
                            </li>
                          ))}
                        </ul>

                        {exp.tools.map((tool) => (
                          <div
                            key={tool.id}
                            className="mt-1 -ms-1 inline-flex min-h-9 items-center gap-x-2 rounded-md border border-transparent p-1 text-sm text-slate-900 transition-colors hover:bg-gray-100 disabled:pointer-events-none disabled:opacity-50 dark:text-slate-200"
                          >
                            <FontAwesomeIcon
                              icon={tool.icon}
                              className="flex-shrink-0 size-5  stroke-current text-slate-800"
                              fill="none"
                            />
                            <span className="ml-0">{tool.name}</span>
                          </div>
                        ))}
                      </div>
                      {/* <!-- End Right Content --> */}
                    </div>
                  ))}
                  <a
                    className="group mt-5 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-gray-800 transition-colors hover:text-gray-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 dark:focus-visible:outline-emerald-300 sm:mt-8"
                    href="/Phillip_F_Chapita_Data_Analyst_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Full Resume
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
                  {/* <!-- End Item --> */}
                </div>
                {/* <!-- End Timeline --> */}
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row">
            <div className="basis-full md:basis-1/2">
              <div className="mx-auto max-w-2xl lg:mx-0">
                <h3 className="mt-10 text-2xl font-bold tracking-tight text-gray-900 sm:mt-16">
                  Education History
                </h3>
                {/* <!-- Timeline --> */}
                <div className="mt-8">
                  {/* <!-- Item --> */}
                  {education.map((edu) => (
                    <div key={edu.name} className="flex gap-x-3 border-b border-gray-200 py-4 last:border-0 sm:border-0 sm:py-0">
                      {/* <!-- Left Content --> */}
                      <div className="text-start">
                        <span className="text-xs font-semibold text-gray-700">
                          {edu.date}
                        </span>
                      </div>
                      {/* <!-- End Left Content --> */}

                      {/* <!-- Icon --> */}
                      <div className="relative last:after:hidden after:absolute after:top-7 after:bottom-0 after:start-3.5 after:w-px after:-translate-x-[0.5px] after:bg-gray-200">
                        <div className="relative z-10 size-7 flex justify-center items-center">
                          <div className="size-2 rounded-full bg-gray-400"></div>
                        </div>
                      </div>
                      {/* <!-- End Icon --> */}

                      {/* <!-- Right Content --> */}
                      <div className="grow pt-0.5 pb-8">
                        <h4 className="flex gap-x-1.5 font-bold text-gray-800">
                          {edu.name}
                        </h4>
                        <p className="text-sm leading-6 text-gray-700 dark:text-gray-300 sm:flex sm:gap-x-1.5">
                          {edu.school}
                        </p>
                      </div>
                      {/* <!-- End Right Content --> */}
                    </div>
                  ))}
                  <a
                    className="group mt-5 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-gray-800 transition-colors hover:text-gray-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 dark:focus-visible:outline-emerald-300 sm:mt-8"
                    href="/Phillip_F_Chapita_Data_Analyst_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Full Resume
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
                  {/* <!-- End Item --> */}
                </div>
                {/* <!-- End Timeline --> */}
              </div>
            </div>
            <div className="basis-full md:basis-1/2 order-3 md:order-none">
              <div className="mx-auto max-w-2xl lg:mx-0">
                <img
                  src={work}
                  alt=""
                  width="983"
                  height="654"
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full object-contain scale-x-[-1]"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
